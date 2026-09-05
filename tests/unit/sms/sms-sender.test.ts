import { describe, expect, test, vi, beforeEach, afterEach } from 'vitest';
import { sendSMS } from '@libs/sms';

// Mock individual providers
vi.mock('@libs/sms/providers/aliyun', () => ({
  sendSMSByAliyun: vi.fn().mockResolvedValue({ success: true, messageId: 'aliyun-msg-1' }),
}));
vi.mock('@libs/sms/providers/twilio', () => ({
  sendSMSByTwilio: vi.fn().mockResolvedValue({ success: true, messageId: 'twilio-msg-1' }),
}));
vi.mock('@libs/sms/providers/tencent', () => ({
  sendSMSByTencent: vi.fn().mockResolvedValue({ success: true, messageId: 'tencent-msg-1' }),
}));

// Mock config
vi.mock('@config', () => ({
  config: {
    sms: {
      defaultProvider: 'aliyun',
    },
  },
}));

describe('sendSMS router', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('routes to aliyun provider by default', async () => {
    const { sendSMSByAliyun } = await import('@libs/sms/providers/aliyun');

    const result = await sendSMS({ to: '13800138000', templateParams: { code: '1234' } });

    expect(result.success).toBe(true);
    expect(result.messageId).toBe('aliyun-msg-1');
    expect(sendSMSByAliyun).toHaveBeenCalledWith({
      to: '13800138000',
      templateParams: { code: '1234' },
    });
  });

  test('routes to twilio when provider is specified', async () => {
    const { sendSMSByTwilio } = await import('@libs/sms/providers/twilio');

    const result = await sendSMS({
      to: '+14155551234',
      message: 'Hello',
      provider: 'twilio',
    });

    expect(result.success).toBe(true);
    expect(result.messageId).toBe('twilio-msg-1');
    expect(sendSMSByTwilio).toHaveBeenCalledWith({
      to: '+14155551234',
      message: 'Hello',
      provider: 'twilio',
    });
  });

  test('routes to tencent when provider is specified', async () => {
    const { sendSMSByTencent } = await import('@libs/sms/providers/tencent');

    const result = await sendSMS({
      to: '+8613800138000',
      templateParams: { code: '5678' },
      provider: 'tencent',
    });

    expect(result.success).toBe(true);
    expect(result.messageId).toBe('tencent-msg-1');
    expect(sendSMSByTencent).toHaveBeenCalledWith({
      to: '+8613800138000',
      templateParams: { code: '5678' },
      provider: 'tencent',
    });
  });

  test('returns error for unsupported provider', async () => {
    const result = await sendSMS({
      to: '13800138000',
      provider: 'unsupported' as any,
    });

    expect(result.success).toBe(false);
    expect(result.error?.name).toBe('UnsupportedProvider');
  });
});
