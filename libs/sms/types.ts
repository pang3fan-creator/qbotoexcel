/**
 * SMS provider type identifiers
 */
export type SMSProvider = 'aliyun' | 'twilio' | 'tencent';

/**
 * Unified SMS sending options
 */
export interface SMSOptions {
  /** Recipient phone number */
  to: string;
  /** Direct message body (Twilio) */
  message?: string;
  /** Sender number or ID (Twilio) */
  from?: string;
  /** Template code (Aliyun / Tencent) */
  templateCode?: string;
  /** Template key-value parameters (Aliyun / Tencent single-key OTP) */
  templateParams?: Record<string, string>;
  /** Ordered template values for positional placeholders (Tencent {1},{2},...) */
  templateParamSet?: string[];
  /** Provider override; defaults to config value */
  provider?: SMSProvider;
}

/**
 * Aliyun SMS options (template-based)
 */
export interface AliyunSMSOptions extends Omit<SMSOptions, 'message'> {
  templateCode: string;
  templateParams?: Record<string, string>;
}

/**
 * Twilio SMS options (direct message)
 */
export interface TwilioSMSOptions extends Omit<SMSOptions, 'templateCode' | 'templateParams'> {
  message: string;
  from?: string;
}

/**
 * Tencent Cloud SMS options (template-based)
 */
export interface TencentSMSOptions extends Omit<SMSOptions, 'message'> {
  templateCode: string;
  templateParams?: Record<string, string>;
  templateParamSet?: string[];
}

/**
 * Unified SMS response
 */
export interface SMSResponse {
  success: boolean;
  messageId?: string;
  requestId?: string;
  error?: {
    message: string;
    name: string;
    provider?: SMSProvider;
  } | null;
}
