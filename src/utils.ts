/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { Computable } from './checks.js'

/**
 * Returns the value of the object.
 * @param value
 * @param context
 */
export function computeValue<T>(
  value?: Computable<T>,
  context?: Record<string, unknown>,
): T | undefined {
  return typeof value === 'function'
    ? // fixme TS2349: This expression is not callable.
      // @ts-ignore
      value(context)
    : value
}

/**
 * Joins parts of a field path.
 * @param paths
 */
export function joinPath(...paths: string[]): string {
  return paths
    .filter((path: string) => path && path.length > 0)
    .join('.')
    .replace('.[', '[')
}
