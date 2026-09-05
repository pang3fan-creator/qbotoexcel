import { SMSOptions, SMSResponse } from './types';
import { sendSMSByAliyun } from './providers/aliyun';
import { sendSMSByTwilio } from './providers/twilio';
import { sendSMSByTencent } from './providers/tencent';
import { config } from '@config';

/**
 * Unified SMS sending interface — dispatches to the appropriate provider.
 */
export async function sendSMS(options: SMSOptions): Promise<SMSResponse> {
  try {
    const provider = options.provider || config.sms.defaultProvider as 'aliyun' | 'twilio' | 'tencent';

    if (!provider) {
      return {
        success: false,
        error: {
          message: 'SMS provider must be specified. Set a default in config or pass options.provider.',
          name: 'MissingProvider',
        },
      };
    }

    console.log(`Using SMS provider: ${provider} for phone: ${options.to}`);

    switch (provider) {
      case 'aliyun':
        return await sendSMSByAliyun(options);

      case 'twilio':
        return await sendSMSByTwilio(options);

      case 'tencent':
        return await sendSMSByTencent(options);

      default:
        return {
          success: false,
          error: {
            message: `Unsupported SMS provider: ${provider}. Supported: aliyun, twilio, tencent`,
            name: 'UnsupportedProvider',
          },
        };
    }
  } catch (error) {
    console.error('SMS sending failed:', error);
    return {
      success: false,
      error: {
        message: error instanceof Error ? error.message : 'Unknown error occurred',
        name: 'SMSSendingError',
      },
    };
  }
}
