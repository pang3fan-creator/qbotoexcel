/**
 * Tencent Cloud SMS Provider — Workers-compatible implementation using fetch + Web Crypto.
 *
 * API reference: https://cloud.tencent.com/document/product/382/55981
 * Signing: TC3-HMAC-SHA256
 * Endpoint: POST https://sms.tencentcloudapi.com
 */
import { SMSOptions, SMSResponse } from '../types';
import { config } from '@config';

// ─── Web Crypto helpers ─────────────────────────────────────────────────────

const encoder = new TextEncoder();

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function sha256Hex(data: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', encoder.encode(data));
  return toHex(digest);
}

async function hmacSha256(key: ArrayBuffer | Uint8Array, data: string): Promise<ArrayBuffer> {
  const keyBuffer = key instanceof Uint8Array ? key.buffer as ArrayBuffer : key;
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyBuffer,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  return crypto.subtle.sign('HMAC', cryptoKey, encoder.encode(data));
}

// ─── Phone formatting ───────────────────────────────────────────────────────

const E164_PATTERN = /^\+[1-9]\d{7,14}$/;

/**
 * Format phone number to E.164 format required by Tencent Cloud SMS.
 */
function formatPhoneForTencent(phoneNumber: string): string {
  const cleanPhone = phoneNumber.replace(/\s/g, '');

  if (cleanPhone.startsWith('+')) {
    if (!E164_PATTERN.test(cleanPhone)) {
      throw new Error(
        `Invalid phone number format: ${phoneNumber}. Tencent SMS requires E.164 format (+[country code][number]).`
      );
    }
    return cleanPhone;
  }

  const digits = cleanPhone.replace(/\D/g, '');

  // 11-digit starting with 1 → assume China mainland
  if (digits.length === 11 && digits.startsWith('1')) {
    const formatted = `+86${digits}`;
    if (!E164_PATTERN.test(formatted)) {
      throw new Error(
        `Invalid phone number format: ${phoneNumber}. Tencent SMS requires E.164 format.`
      );
    }
    return formatted;
  }

  // 13-digit starting with 86 → already has country code
  if (digits.startsWith('86') && digits.length === 13) {
    const formatted = `+${digits}`;
    if (!E164_PATTERN.test(formatted)) {
      throw new Error(
        `Invalid phone number format: ${phoneNumber}. Tencent SMS requires E.164 format.`
      );
    }
    return formatted;
  }

  throw new Error(
    `Invalid phone number format: ${phoneNumber}. Tencent SMS requires E.164 format (+[country code][number]).`
  );
}

// ─── Template parameter handling ────────────────────────────────────────────

/**
 * Convert template parameters to ordered TemplateParamSet values.
 * Tencent uses positional placeholders {1}, {2}, etc.
 */
function buildTemplateParamSet(
  templateParams?: Record<string, string>,
  templateParamSet?: string[],
): string[] {
  if (templateParamSet?.length) {
    return templateParamSet;
  }

  if (!templateParams) {
    return [];
  }

  const keys = Object.keys(templateParams);
  if (keys.length === 0) return [];

  // Single key → single value (typical OTP use case)
  if (keys.length === 1) {
    return [templateParams[keys[0]!]!];
  }

  // Multiple keys must be numeric for positional ordering
  const allNumericKeys = keys.every((key) => /^\d+$/.test(key));
  if (!allNumericKeys) {
    throw new Error(
      'Tencent SMS multi-parameter templates require numeric keys ("1", "2", ...). Use templateParamSet for explicit ordering.'
    );
  }

  return keys
    .sort((a, b) => Number(a) - Number(b))
    .map((key) => templateParams[key]!);
}

// ─── TC3-HMAC-SHA256 Signing ────────────────────────────────────────────────

const SERVICE = 'sms';
const HOST = 'sms.tencentcloudapi.com';
const ALGORITHM = 'TC3-HMAC-SHA256';

interface SignResult {
  authorization: string;
  timestamp: string;
}

/**
 * Build TC3-HMAC-SHA256 Authorization header.
 * Reference: https://cloud.tencent.com/document/api/382/52072
 */
async function buildAuthorization(
  secretId: string,
  secretKey: string,
  body: string,
  action: string,
  version: string,
  region: string,
): Promise<SignResult> {
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const date = new Date(Number(timestamp) * 1000).toISOString().slice(0, 10); // YYYY-MM-DD

  // Step 1: Canonical request
  const hashedPayload = await sha256Hex(body);
  const canonicalRequest = [
    'POST',
    '/',
    '',
    `content-type:application/json\nhost:${HOST}\nx-tc-action:${action.toLowerCase()}\n`,
    'content-type;host;x-tc-action',
    hashedPayload,
  ].join('\n');

  // Step 2: String to sign
  const credentialScope = `${date}/${SERVICE}/tc3_request`;
  const hashedCanonicalRequest = await sha256Hex(canonicalRequest);
  const stringToSign = `${ALGORITHM}\n${timestamp}\n${credentialScope}\n${hashedCanonicalRequest}`;

  // Step 3: Derive signing key
  const secretDate = await hmacSha256(encoder.encode(`TC3${secretKey}`), date);
  const secretService = await hmacSha256(secretDate, SERVICE);
  const signingKey = await hmacSha256(secretService, 'tc3_request');

  // Step 4: Calculate signature
  const signature = toHex(await hmacSha256(signingKey, stringToSign));

  const authorization =
    `${ALGORITHM} Credential=${secretId}/${credentialScope}, SignedHeaders=content-type;host;x-tc-action, Signature=${signature}`;

  return { authorization, timestamp };
}

// ─── Public API ─────────────────────────────────────────────────────────────

/**
 * Send SMS via Tencent Cloud SMS API using fetch + Web Crypto signing.
 */
export async function sendSMSByTencent(options: SMSOptions): Promise<SMSResponse> {
  try {
    const tencentConfig = config.sms.tencent;
    const secretId = tencentConfig.secretId;
    const secretKey = tencentConfig.secretKey;
    const smsSdkAppId = tencentConfig.smsSdkAppId;
    const signName = tencentConfig.signName;
    const templateId = options.templateCode || tencentConfig.templateId;
    const region = tencentConfig.region;

    if (!secretId || !secretKey || !smsSdkAppId || !signName || !templateId) {
      return {
        success: false,
        error: {
          message: 'Tencent SMS is not configured. Check TENCENT_SECRET_ID, TENCENT_SECRET_KEY, TENCENT_SMS_SDK_APP_ID, TENCENT_SMS_SIGN_NAME, TENCENT_SMS_TEMPLATE_ID.',
          name: 'TencentSMSError',
          provider: 'tencent',
        },
      };
    }

    if (options.message) {
      console.warn('Tencent SMS uses template mechanism. The message field will be ignored.');
    }

    const formattedPhone = formatPhoneForTencent(options.to);
    const templateParamSet = buildTemplateParamSet(options.templateParams, options.templateParamSet);

    const requestBody = JSON.stringify({
      SmsSdkAppId: smsSdkAppId,
      SignName: signName,
      PhoneNumberSet: [formattedPhone],
      TemplateId: templateId,
      TemplateParamSet: templateParamSet,
    });

    const action = 'SendSms';
    const version = '2021-01-11';

    const { authorization, timestamp } = await buildAuthorization(
      secretId,
      secretKey,
      requestBody,
      action,
      version,
      region,
    );

    const response = await fetch(`https://${HOST}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Host': HOST,
        'Authorization': authorization,
        'X-TC-Action': action,
        'X-TC-Version': version,
        'X-TC-Timestamp': timestamp,
        'X-TC-Region': region,
      },
      body: requestBody,
    });

    const result = await response.json() as Record<string, any>;
    const resp = result.Response;

    if (!resp) {
      return {
        success: false,
        error: {
          message: 'Empty response from Tencent SMS service',
          name: 'TencentSMSError',
          provider: 'tencent',
        },
      };
    }

    // API-level error
    if (resp.Error) {
      return {
        success: false,
        requestId: resp.RequestId || '',
        error: {
          message: resp.Error.Message || `Tencent SMS error: ${resp.Error.Code}`,
          name: 'TencentSMSError',
          provider: 'tencent',
        },
      };
    }

    const sendStatusSet = resp.SendStatusSet;
    if (!sendStatusSet || sendStatusSet.length === 0) {
      return {
        success: false,
        requestId: resp.RequestId || '',
        error: {
          message: 'Empty SendStatusSet from Tencent SMS service',
          name: 'TencentSMSError',
          provider: 'tencent',
        },
      };
    }

    const status = sendStatusSet[0];

    if (status.Code !== 'Ok') {
      return {
        success: false,
        requestId: resp.RequestId || '',
        error: {
          message: status.Message || `Tencent SMS error: ${status.Code}`,
          name: 'TencentSMSError',
          provider: 'tencent',
        },
      };
    }

    console.log(`Tencent SMS sent successfully: ${status.SerialNo}`);

    return {
      success: true,
      messageId: status.SerialNo || '',
      requestId: resp.RequestId || '',
    };
  } catch (error) {
    console.error('Failed to send SMS via Tencent:', error);
    return {
      success: false,
      error: {
        message: error instanceof Error ? error.message : 'Unknown error',
        name: 'TencentSMSError',
        provider: 'tencent',
      },
    };
  }
}
