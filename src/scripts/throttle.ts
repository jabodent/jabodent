// Copyright 2018-2023 the Deno authors. All rights reserved. MIT license.
// This module is browser compatible.

/**
 * A throttled function that will be delayed by a given `wait`
 * time in milliseconds. Subsequent calls within this period 
 * will be ignored until the `wait` time has passed.
 */
export interface ThrottledFunction<T extends Array<unknown>> {
  (...args: T): void;
  /** Clears the throttle timeout. */
  clear(): void;
  /** Returns a boolean whether a throttle call is pending or not. */
  readonly pending: boolean;
}

/**
 * Creates a throttled function that delays the given `func`
 * by a given `wait` time in milliseconds. Subsequent calls 
 * within this period will be ignored until the `wait` time has passed.
 *
 * @example
 * ```
 * import { throttle } from "https://deno.land/std@$STD_VERSION/async/throttle.ts";
 *
 * const log = throttle(
 *   (event: Deno.FsEvent) =>
 *     console.log("[%s] %s", event.kind, event.paths[0]),
 *   200,
 * );
 *
 * for await (const event of Deno.watchFs("./")) {
 *   log(event);
 * }
 * ```
 *
 * @param fn    The function to throttle.
 * @param wait  The time in milliseconds to delay the function.
 */
// deno-lint-ignore no-explicit-any
export function throttle<T extends Array<any>>(
  fn: (this: ThrottledFunction<T>, ...args: T) => void,
  wait: number,
): ThrottledFunction<T> {
  let timeout: number | null = null;
  let lastCallTime: number | null = null;
  let context: unknown | null = null;
  let args: T | null = null;

  const throttled: ThrottledFunction<T> = ((...callArgs: T) => {
    context = throttled;
    args = callArgs;
    const now = Date.now();

    if (!lastCallTime) {
      lastCallTime = now;
      fn.call(context as ThrottledFunction<T>, ...args);
    } else {
      const timeSinceLastCall = now - (lastCallTime as number);
      if (timeSinceLastCall >= wait) {
        lastCallTime = now;
        fn.call(context as ThrottledFunction<T>, ...args);
      } else if (!timeout) {
        timeout = setTimeout(() => {
          lastCallTime = Date.now();
          timeout = null;
          fn.call(context as ThrottledFunction<T>, ...args);
        }, wait - timeSinceLastCall);
      }
    }
  }) as ThrottledFunction<T>;

  throttled.clear = () => {
    if (typeof timeout === "number") {
      clearTimeout(timeout);
      timeout = null;
    }
  };

  Object.defineProperty(throttled, "pending", {
    get: () => typeof timeout === "number",
  });

  return throttled;
}
