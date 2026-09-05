import { describe, expect, test, vi, beforeEach, afterEach } from 'vitest';
import { sendSMSByTencent } from '@libs/sms/providers/tencent';

// Mock config
vi.mock('@config', () => ({
  config: {
    sms: {
      tencent: {
        secretId: 'AKIDz8krbsJ5yKBZQpn74WFkmLPx3EXAMPLE',
        secretKey: 'Gu5t9xGARNpq86cd98joQYCN3EXAMPLE',
        smsSdkAppId: '1400006666',
        signName: 'TestSign',
        templateId: '400000',
        region: 'ap-guangzhou',
      },
    },
  },
}));

describe('Tencent Cloud SMS Provider (TC3-HMAC-SHA256)', () => {
  let fetchSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    fetchSpy = vi.spyOn(globalThis, 'fetch');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('sends SMS with correct TC3 signature headers', async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          Response: {
            SendStatusSet: [{ SerialNo: 'serial:123', Code: 'Ok', Message: 'send success' }],
            RequestId: 'req-abc-123',
          },
        }),
        { status: 200 },
      ),
    );

    const result = await sendSMSByTencent({
      to: '+8613800138000',
      templateParams: { code: '5678' },
    });

    expect(result.success).toBe(true);
    expect(result.messageId).toBe('serial:123');
    expect(result.requestId).toBe('req-abc-123');

    // Verify fetch call
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, options] = fetchSpy.mock.calls[0]!;

    expect(url).toBe('https://sms.tencentcloudapi.com');
    expect(options!.method).toBe('POST');

    // Verify TC3 required headers
    const headers = options!.headers as Record<string, string>;
    expect(headers['Content-Type']).toBe('application/json');
    expect(headers['Host']).toBe('sms.tencentcloudapi.com');
    expect(headers['X-TC-Action']).toBe('SendSms');
    expect(headers['X-TC-Version']).toBe('2021-01-11');
    expect(headers['X-TC-Timestamp']).toMatch(/^\d+$/);
    expect(headers['X-TC-Region']).toBe('ap-guangzhou');

    // Verify Authorization header format
    expect(headers['Authorization']).toMatch(
      /^TC3-HMAC-SHA256 Credential=AKIDz8krbsJ5yKBZQpn74WFkmLPx3EXAMPLE\/\d{4}-\d{2}-\d{2}\/sms\/tc3_request, SignedHeaders=content-type;host;x-tc-action, Signature=[a-f0-9]{64}$/,
    );

    // Verify request body
    const body = JSON.parse(options!.body as string);
    expect(body.SmsSdkAppId).toBe('1400006666');
    expect(body.SignName).toBe('TestSign');
    expect(body.PhoneNumberSet).toEqual(['+8613800138000']);
    expect(body.TemplateId).toBe('400000');
    expect(body.TemplateParamSet).toEqual(['5678']);
  });

  test('formats Chinese 11-digit number with +86 prefix', async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          Response: {
            SendStatusSet: [{ SerialNo: 's1', Code: 'Ok' }],
            RequestId: 'r1',
          },
        }),
        { status: 200 },
      ),
    );

    await sendSMSByTencent({ to: '13912345678', templateParams: { code: '1111' } });

    const body = JSON.parse(fetchSpy.mock.calls[0]![1]!.body as string);
    expect(body.PhoneNumberSet).toEqual(['+8613912345678']);
  });

  test('uses templateParamSet for ordered positional parameters', async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          Response: {
            SendStatusSet: [{ SerialNo: 's2', Code: 'Ok' }],
            RequestId: 'r2',
          },
        }),
        { status: 200 },
      ),
    );

    await sendSMSByTencent({
      to: '+8613800138000',
      templateParamSet: ['value1', 'value2', 'value3'],
    });

    const body = JSON.parse(fetchSpy.mock.calls[0]![1]!.body as string);
    expect(body.TemplateParamSet).toEqual(['value1', 'value2', 'value3']);
  });

  test('converts numeric-keyed templateParams to ordered array', async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          Response: {
            SendStatusSet: [{ SerialNo: 's3', Code: 'Ok' }],
            RequestId: 'r3',
          },
        }),
        { status: 200 },
      ),
    );

    await sendSMSByTencent({
      to: '+8613800138000',
      templateParams: { '2': 'second', '1': 'first', '3': 'third' },
    });

    const body = JSON.parse(fetchSpy.mock.calls[0]![1]!.body as string);
    expect(body.TemplateParamSet).toEqual(['first', 'second', 'third']);
  });

  test('returns error when API returns Error in Response', async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          Response: {
            Error: { Code: 'AuthFailure.SignatureFailure', Message: 'Signature expired' },
            RequestId: 'r4',
          },
        }),
        { status: 200 },
      ),
    );

    const result = await sendSMSByTencent({
      to: '+8613800138000',
      templateParams: { code: '0000' },
    });

    expect(result.success).toBe(false);
    expect(result.error?.message).toBe('Signature expired');
    expect(result.error?.provider).toBe('tencent');
  });

  test('returns error when SendStatusSet item has non-Ok code', async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          Response: {
            SendStatusSet: [
              { SerialNo: '', Code: 'FailedOperation.FrequencyLimit', Message: 'Rate limited' },
            ],
            RequestId: 'r5',
          },
        }),
        { status: 200 },
      ),
    );

    const result = await sendSMSByTencent({
      to: '+8613800138000',
      templateParams: { code: '2222' },
    });

    expect(result.success).toBe(false);
    expect(result.error?.message).toBe('Rate limited');
  });

  test('rejects non-numeric multi-key templateParams', async () => {
    const result = await sendSMSByTencent({
      to: '+8613800138000',
      templateParams: { code: '1234', name: 'User' },
    });

    expect(result.success).toBe(false);
    expect(result.error?.message).toContain('numeric keys');
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  test('rejects invalid phone number format', async () => {
    const result = await sendSMSByTencent({
      to: '12345',
      templateParams: { code: '1111' },
    });

    expect(result.success).toBe(false);
    expect(result.error?.message).toContain('E.164 format');
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  test('uses explicit templateCode over config default', async () => {
    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          Response: {
            SendStatusSet: [{ SerialNo: 's4', Code: 'Ok' }],
            RequestId: 'r6',
          },
        }),
        { status: 200 },
      ),
    );

    await sendSMSByTencent({
      to: '+8613800138000',
      templateCode: 'CUSTOM_TPL_999',
      templateParams: { code: '7777' },
    });

    const body = JSON.parse(fetchSpy.mock.calls[0]![1]!.body as string);
    expect(body.TemplateId).toBe('CUSTOM_TPL_999');
  });
});
