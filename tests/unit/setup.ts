import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

// jsdom's TextEncoder returns bytes from another realm, which tweetnacl's
// `instanceof Uint8Array` check rejects. Browsers don't have this problem.
const RealmEncoder = globalThis.TextEncoder;
globalThis.TextEncoder = class extends RealmEncoder {
  encode(input?: string) {
    return new Uint8Array(super.encode(input));
  }
} as typeof TextEncoder;

// jsdom lacks these; Radix and the motion components touch them.
if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}
class RO {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver ??= RO as unknown as typeof ResizeObserver;
Element.prototype.scrollIntoView ??= () => {};
Element.prototype.hasPointerCapture ??= () => false;
Element.prototype.releasePointerCapture ??= () => {};
