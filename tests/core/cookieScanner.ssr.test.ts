// @vitest-environment node
import { expect, it } from 'vitest';
import { parseBrowserCookies } from '../../src/core/cookieScanner';

it('returns no cookies without a browser document', () => {
  expect(parseBrowserCookies()).toEqual([]);
});
