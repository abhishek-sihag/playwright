import { APIRequestContext, APIResponse } from '@playwright/test';

export interface ApiCallLog {
  method: string;
  url: string;
  requestBody?: unknown;
  status: number;
  responseBody: string;
}

const METHODS = ['get', 'post', 'put', 'patch', 'delete', 'head', 'fetch'];

export function recordCalls(ctx: APIRequestContext, calls: ApiCallLog[]): APIRequestContext {
  return new Proxy(ctx, {
    get(target, prop) {
      const value = Reflect.get(target, prop, target);
      if (typeof value !== 'function') return value;

      if (typeof prop === 'string' && METHODS.includes(prop)) {
        return async (url: string, options?: { data?: unknown; method?: string }) => {
          const res: APIResponse = await value.call(target, url, options);
          calls.push({
            method: prop === 'fetch' ? (options?.method ?? 'GET') : prop.toUpperCase(),
            url: res.url(),
            requestBody: options?.data,
            status: res.status(),
            responseBody: await res.text(), // safe: body can be read again by res.json()
          });
          return res;
        };
      }
      return value.bind(target);
    },
  });
}