/**
 * Alibaba Cloud SMS Provider — Workers-compatible implementation using fetch + Web Crypto.
 *
 * API reference: https://help.aliyun.com/document_detail/419273.html
 * Signing: ACS3-HMAC-SHA256 (China SMS API V3 signature)
 * Endpoint: POST https://dysmsapi.aliyuncs.com/?Action=SendSms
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

function generateNonce(): string {
  return crypto.randomUUID();
}

// ─── Phone formatting ───────────────────────────────────────────────────────

/**
 * Format phone number for Aliyun SMS (China mainland: bare 11-digit number).
 */
function formatPhoneForAliyun(phoneNumber: string): string {
  let cleanPhone = phoneNumber.replace(/\D/g, '');

  // Strip +86 prefix
  if (cleanPhone.startsWith('86') && cleanPhone.length === 13) {
    cleanPhone = cleanPhone.substring(2);
  }

  if (cleanPhone.length !== 11 || !cleanPhone.startsWith('1')) {
    throw new Error(
      `Invalid China mainland phone number: ${phoneNumber}. Aliyun SMS only supports 11-digit numbers starting with 1.`
    );
  }

  return cleanPhone;
}

// ─── ACS3-HMAC-SHA256 Signing ───────────────────────────────────────────────

interface SignParams {
  method: string;
  host: string;
  path: string;
  query: string;
  headers: Record<string, string>;
  signedHeaders: string[];
  body: string;
  accessKeyId: string;
  accessKeySecret: string;
}

/**
 * Build the ACS3-HMAC-SHA256 Authorization header value.
 * Reference: https://help.aliyun.com/document_detail/2618067.html
 */
async function buildAuthorization(params: SignParams): Promise<string> {
  const { method, path, query, headers, signedHeaders, body, accessKeyId, accessKeySecret } = params;

  // Canonical headers (lowercase sorted, terminated with \n)
  const canonicalHeaders = signedHeaders
    .map((h) => `${h}:${headers[h]!.trim()}`)
    .join('\n') + '\n';

  const signedHeadersStr = signedHeaders.join(';');

  const hashedPayload = await sha256Hex(body);

  // Canonical request
  const canonicalRequest = [
    method,
    path,
    query,
    canonicalHeaders,
    signedHeadersStr,
    hashedPayload,
  ].join('\n');

  // String to sign
  const hashedCanonicalRequest = await sha256Hex(canonicalRequest);
  const stringToSign = `ACS3-HMAC-SHA256\n${hashedCanonicalRequest}`;

  // Signature
  const signature = toHex(await hmacSha256(encoder.encode(accessKeySecret), stringToSign));

  return `ACS3-HMAC-SHA256 Credential=${accessKeyId},SignedHeaders=${signedHeadersStr},Signature=${signature}`;
}

// ─── Public API ─────────────────────────────────────────────────────────────

/**
 * Send SMS via Alibaba Cloud SMS API using fetch + Web Crypto signing.
 */
export async function sendSMSByAliyun(options: SMSOptions): Promise<SMSResponse> {
  try {
    const aliyunConfig = config.sms.aliyun;
    const accessKeyId = aliyunConfig.accessKeyId;
    const accessKeySecret = aliyunConfig.accessKeySecret;

    if (!accessKeyId || !accessKeySecret) {
      return {
        success: false,
        error: {
          message: 'Aliyun SMS is not configured. Check ALIYUN_ACCESS_KEY_ID and ALIYUN_ACCESS_KEY_SECRET.',
          name: 'AliyunSMSError',
          provider: 'aliyun',
        },
      };
    }

    const formattedPhone = formatPhoneForAliyun(options.to);
    const templateCode = options.templateCode || aliyunConfig.templateCode;
    const signName = aliyunConfig.signName;

    if (!templateCode || !signName) {
      return {
        success: false,
        error: {
          message: 'Aliyun SMS requires ALIYUN_SMS_TEMPLATE_CODE and ALIYUN_SMS_SIGN_NAME.',
          name: 'AliyunSMSError',
          provider: 'aliyun',
        },
      };
    }

    const host = aliyunConfig.endpoint || 'dysmsapi.aliyuncs.com';
    const now = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
    const nonce = generateNonce();

    // Request body (JSON)
    const requestBody = JSON.stringify({
      PhoneNumbers: formattedPhone,
      SignName: signName,
      TemplateCode: templateCode,
      TemplateParam: options.templateParams ? JSON.stringify(options.templateParams) : undefined,
    });

    const contentSha256 = await sha256Hex(requestBody);

    // Headers required for signing
    const headers: Record<string, string> = {
      'content-type': 'application/json',
      'host': host,
      'x-acs-action': 'SendSms',
      'x-acs-content-sha256': contentSha256,
      'x-acs-date': now,
      'x-acs-signature-nonce': nonce,
      'x-acs-version': '2017-05-25',
    };

    const signedHeaders = Object.keys(headers).sort();

    const authorization = await buildAuthorization({
      method: 'POST',
      host,
      path: '/',
      query: '',
      headers,
      signedHeaders,
      body: requestBody,
      accessKeyId,
      accessKeySecret,
    });

    const response = await fetch(`https://${host}/`, {
      method: 'POST',
      headers: {
        ...headers,
        'Authorization': authorization,
      },
      body: requestBody,
    });

    const data = await response.json() as Record<string, any>;

    if (data.Code !== 'OK') {
      return {
        success: false,
        requestId: data.RequestId || '',
        error: {
          message: data.Message || `Aliyun SMS error: ${data.Code}`,
          name: 'AliyunSMSError',
          provider: 'aliyun',
        },
      };
    }

    console.log(`Aliyun SMS sent successfully: ${data.BizId}`);

    return {
      success: true,
      messageId: data.BizId || '',
      requestId: data.RequestId || '',
    };
  } catch (error) {
    console.error('Failed to send SMS via Aliyun:', error);
    return {
      success: false,
      error: {
        message: error instanceof Error ? error.message : 'Unknown error',
        name: 'AliyunSMSError',
        provider: 'aliyun',
      },
    };
  }
}
