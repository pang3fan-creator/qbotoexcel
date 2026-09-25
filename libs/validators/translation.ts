/**
 * Interpolation helper for translated strings.
 *
 * Deliberately not part of `./index.ts`. That barrel also re-exports the zod schemas, and
 * `useTranslation` — imported by every page — needs only this one function; going through
 * the barrel pulled zod (~63 KiB unminified) into the public entry bundle for pages that
 * never validate anything.
 */
export function createNextTranslationFunction(translations: any) {
  return (key: string, params?: Record<string, any>) => {
    // 获取嵌套对象中的值
    const value = key.split('.').reduce((obj, path) => obj?.[path], translations);

    // 如果没有参数或值不是字符串，直接返回
    if (!params || typeof value !== 'string') {
      return value;
    }

    // 替换参数占位符
    return Object.entries(params).reduce((message, [key, value]) => {
      return message.replace(`{${key}}`, String(value));
    }, value);
  };
}
