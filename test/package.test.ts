/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { execFileSync, spawnSync } from 'node:child_process'

import { describe, expect, it } from 'vitest'

describe('package', () => {
  it('should be importable as native ESM with its locales', () => {
    const script = [
      "import { Schema } from '@jalik/schema'",
      "import en from '@jalik/schema/locales/en'",
      "const schema = new Schema({ name: { type: 'string' } })",
      "console.log(JSON.stringify([schema.isValid({ name: 'test' }), schema.clean({ name: 'test' }).name, typeof en]))",
    ].join('\n')
    const output = execFileSync(process.execPath, ['--input-type=module', '-e', script], {
      encoding: 'utf8',
    })

    expect(output.trim()).toBe('[true,"test","object"]')
  })

  it('should not be importable as CommonJS', () => {
    const result = spawnSync(process.execPath, ['-e', "require('@jalik/schema')"], {
      encoding: 'utf8',
    })

    expect(result.status).not.toBe(0)
    expect(result.stderr).toContain('ERR_PACKAGE_PATH_NOT_EXPORTED')
  })
})
