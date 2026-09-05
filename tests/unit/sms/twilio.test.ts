import { describe, expect, test, vi, beforeEach, afterEach } from 'vitest';
import { sendSMSByTwilio } from '@libs/sms/providers/twilio';

// Mock config
vi.mock('@config', () => ({
  config: {
    sms: {
      twilio: {
        accountSid: 'AC1234567890abcdef1234567890abcdef',
        authToken: 'test_auth_token_1234567890abcdef',
        defaultFrom: '+15551234567',
      },
    },
  },
}));

describe('Twilio SMS Provider (fetch-based)', () => {
  let fetchSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    fetchSpy = vi.spyOn(globalThis, 'fetch');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('sends SMS with correct Basic Auth header and form body', async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(JSON.stringify({ sid: 'SM1234567890', status: 'queued' }), {
        status: 201,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const result = await sendSMSByTwilio({
      to: '+14155551234',
      message: 'Your code is 1234',
    });

    expect(result.success).toBe(true);
    expect(result.messageId).toBe('SM1234567890');

    // Verify fetch was called correctly
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, options] = fetchSpy.mock.calls[0]!;

    expect(url).toBe(
      'https://api.twilio.com/2010-04-01/Accounts/AC1234567890abcdef1234567890abcdef/Messages.json',
    );
    expect(options!.method).toBe('POST');

    // Verify Basic Auth
    const expectedAuth = btoa('AC1234567890abcdef1234567890abcdef:test_auth_token_1234567890abcdef');
    expect(options!.headers).toHaveProperty('Authorization', `Basic ${expectedAuth}`);
    expect(options!.headers).toHaveProperty('Content-Type', 'application/x-www-form-urlencoded');

    // Verify form body
    const body = new URLSearchParams(options!.body as string);
    expect(body.get('To')).toBe('+14155551234');
    expect(body.get('From')).toBe('+15551234567');
    expect(body.get('Body')).toBe('Your code is 1234');
  });

  test('auto-formats Chinese 11-digit number with +86 prefix', async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(JSON.stringify({ sid: 'SM0000' }), { status: 201 }),
    );

    await sendSMSByTwilio({ to: '13800138000', message: 'code: 9999' });

    const body = new URLSearchParams(fetchSpy.mock.calls[0]![1]!.body as string);
    expect(body.get('To')).toBe('+8613800138000');
  });

  test('returns error when message is missing', async () => {
    const result = await sendSMSByTwilio({ to: '+14155551234' });

    expect(result.success).toBe(false);
    expect(result.error?.name).toBe('TwilioSMSError');
    expect(result.error?.message).toContain('message content');
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  test('returns error on Twilio API 4xx response', async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(JSON.stringify({ message: 'Invalid phone number', code: 21211 }), {
        status: 400,
      }),
    );

    const result = await sendSMSByTwilio({
      to: '+14155551234',
      message: 'test',
    });

    expect(result.success).toBe(false);
    expect(result.error?.message).toBe('Invalid phone number');
    expect(result.error?.provider).toBe('twilio');
  });

  test('uses custom from number when provided', async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(JSON.stringify({ sid: 'SM5678' }), { status: 201 }),
    );

    await sendSMSByTwilio({
      to: '+14155551234',
      message: 'hello',
      from: '+19876543210',
    });

    const body = new URLSearchParams(fetchSpy.mock.calls[0]![1]!.body as string);
    expect(body.get('From')).toBe('+19876543210');
  });
});
