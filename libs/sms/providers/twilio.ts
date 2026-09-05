/**
 * Twilio SMS Provider — Workers-compatible implementation using fetch + Basic Auth.
 *
 * API reference: https://www.twilio.com/docs/messaging/api/message-resource#create-a-message-resource
 * Endpoint: POST https://api.twilio.com/2010-04-01/Accounts/{AccountSid}/Messages.json
 * Auth: HTTP Basic (AccountSid:AuthToken)
 * Body: application/x-www-form-urlencoded
 */
import { SMSOptions, SMSResponse } from '../types';
import { config } from '@config';

const TWILIO_API_BASE = 'https://api.twilio.com/2010-04-01/Accounts';

/**
 * Format phone number to E.164 international format required by Twilio.
 */
function formatPhoneForTwilio(phoneNumber: string): string {
  if (phoneNumber.startsWith('+')) {
    return phoneNumber;
  }

  const cleanPhone = phoneNumber.replace(/\D/g, '');

  // 11-digit starting with 1 → assume China mainland
  if (cleanPhone.length === 11 && cleanPhone.startsWith('1')) {
    return '+86' + cleanPhone;
  }

  throw new Error(
    `International phone number must include country code: ${phoneNumber}. Twilio requires E.164 format.`
  );
}

/**
 * Send SMS via Twilio REST API using fetch.
 */
export async function sendSMSByTwilio(options: SMSOptions): Promise<SMSResponse> {
  try {
    if (!options.message) {
      throw new Error('Twilio SMS requires message content.');
    }

    const accountSid = config.sms.twilio.accountSid;
    const authToken = config.sms.twilio.authToken;

    if (!accountSid || !authToken) {
      return {
        success: false,
        error: {
          message: 'Twilio is not configured. Check TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN.',
          name: 'TwilioSMSError',
          provider: 'twilio',
        },
      };
    }

    const formattedPhone = formatPhoneForTwilio(options.to);
    const from = options.from || config.sms.twilio.defaultFrom;

    if (!from) {
      return {
        success: false,
        error: {
          message: 'Twilio requires a "from" number. Set TWILIO_DEFAULT_FROM or pass options.from.',
          name: 'TwilioSMSError',
          provider: 'twilio',
        },
      };
    }

    // Build form-encoded body
    const body = new URLSearchParams({
      To: formattedPhone,
      From: from,
      Body: options.message,
    });

    // Basic Auth header
    const credentials = btoa(`${accountSid}:${authToken}`);

    const url = `${TWILIO_API_BASE}/${accountSid}/Messages.json`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: body.toString(),
    });

    const data = await response.json() as Record<string, any>;

    if (!response.ok) {
      return {
        success: false,
        error: {
          message: data.message || `Twilio API error: ${response.status}`,
          name: 'TwilioSMSError',
          provider: 'twilio',
        },
      };
    }

    console.log(`Twilio SMS sent successfully: ${data.sid}`);

    return {
      success: true,
      messageId: data.sid,
    };
  } catch (error) {
    console.error('Failed to send SMS via Twilio:', error);
    return {
      success: false,
      error: {
        message: error instanceof Error ? error.message : 'Unknown error',
        name: 'TwilioSMSError',
        provider: 'twilio',
      },
    };
  }
}
