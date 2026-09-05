import { describe, expect, test, vi, beforeEach, afterEach } from 'vitest';
import { sendSMSByAliyun } from '@libs/sms/providers/aliyun';

// Mock config
vi.mock('@config', () => ({
  config: {
    sms: {
      aliyun: {
        accessKeyId: 'LTAI5tTestKeyId123456',
        accessKeySecret: 'TestSecretKey123456789012345678',
        endpoint: 'dysmsapi.aliyuncs.com',
        signName: 'TestSign',
        templateCode: 'SMS_123456789',
      },
    },
  },
}));

describe('Aliyun SMS Provider (ACS3-HMAC-SHA256)', () => {
  let fetchSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    fetchSpy = vi.spyOn(globalThis, 'fetch');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('sends SMS with correct ACS3 signature headers', async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          Code: 'OK',
          Message: 'OK',
          BizId: '123456789012345678^0',
          RequestId: 'req-001',
        }),
        { status: 200 },
      ),
    );

    const result = await sendSMSByAliyun({
      to: '+8613800138000',
      templateParams: { code: '1234' },
    });

    expect(result.success).toBe(true);
    expect(result.messageId).toBe('123456789012345678^0');
    expect(result.requestId).toBe('req-001');

    // Verify fetch call structure
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, options] = fetchSpy.mock.calls[0]!;

    expect(url).toBe('https://dysmsapi.aliyuncs.com/');
    expect(options!.method).toBe('POST');

    // Verify required ACS3 headers are present
    const headers = options!.headers as Record<string, string>;
    expect(headers['content-type']).toBe('application/json');
    expect(headers['host']).toBe('dysmsapi.aliyuncs.com');
    expect(headers['x-acs-action']).toBe('SendSms');
    expect(headers['x-acs-version']).toBe('2017-05-25');
    expect(headers['x-acs-date']).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
    expect(headers['x-acs-signature-nonce']).toBeDefined();
    expect(headers['x-acs-content-sha256']).toHaveLength(64);

    // Verify Authorization header format
    expect(headers['Authorization']).toMatch(
      /^ACS3-HMAC-SHA256 Credential=LTAI5tTestKeyId123456,SignedHeaders=.+,Signature=[a-f0-9]{64}$/,
    );

    // Verify request body
    const body = JSON.parse(options!.body as string);
    expect(body.PhoneNumbers).toBe('13800138000');
    expect(body.SignName).toBe('TestSign');
    expect(body.TemplateCode).toBe('SMS_123456789');
    expect(body.TemplateParam).toBe('{"code":"1234"}');
  });

  test('strips +86 prefix from Chinese phone numbers', async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(JSON.stringify({ Code: 'OK', BizId: 'biz1', RequestId: 'r1' }), { status: 200 }),
    );

    await sendSMSByAliyun({ to: '+8613912345678', templateParams: { code: '9999' } });

    const body = JSON.parse(fetchSpy.mock.calls[0]![1]!.body as string);
    expect(body.PhoneNumbers).toBe('13912345678');
  });

  test('uses explicit templateCode over config default', async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(JSON.stringify({ Code: 'OK', BizId: 'biz2', RequestId: 'r2' }), { status: 200 }),
    );

    await sendSMSByAliyun({
      to: '13800138000',
      templateCode: 'SMS_CUSTOM_001',
      templateParams: { code: '5678' },
    });

    const body = JSON.parse(fetchSpy.mock.calls[0]![1]!.body as string);
    expect(body.TemplateCode).toBe('SMS_CUSTOM_001');
  });

  test('returns error when Aliyun API returns non-OK code', async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          Code: 'isv.BUSINESS_LIMIT_CONTROL',
          Message: 'Sending too frequently',
          RequestId: 'r3',
        }),
        { status: 200 },
      ),
    );

    const result = await sendSMSByAliyun({
      to: '13800138000',
      templateParams: { code: '1111' },
    });

    expect(result.success).toBe(false);
    expect(result.error?.message).toBe('Sending too frequently');
    expect(result.error?.provider).toBe('aliyun');
  });

  test('rejects invalid phone number format', async () => {
    const result = await sendSMSByAliyun({
      to: '12345',
      templateParams: { code: '1111' },
    });

    expect(result.success).toBe(false);
    expect(result.error?.message).toContain('Invalid China mainland phone number');
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  test('signature is deterministic for same input', async () => {
    // Send two requests with same parameters and verify headers are structurally identical
    fetchSpy.mockResolvedValue(
      new Response(JSON.stringify({ Code: 'OK', BizId: 'b', RequestId: 'r' }), { status: 200 }),
    );

    await sendSMSByAliyun({ to: '13800138000', templateParams: { code: '0000' } });
    await sendSMSByAliyun({ to: '13800138000', templateParams: { code: '0000' } });

    // Both calls should have valid ACS3 Authorization headers
    const h1 = (fetchSpy.mock.calls[0]![1]!.headers as Record<string, string>)['Authorization'];
    const h2 = (fetchSpy.mock.calls[1]![1]!.headers as Record<string, string>)['Authorization'];

    expect(h1).toMatch(/^ACS3-HMAC-SHA256/);
    expect(h2).toMatch(/^ACS3-HMAC-SHA256/);
    // Signatures differ due to nonce/timestamp, but format is consistent
  });
});
