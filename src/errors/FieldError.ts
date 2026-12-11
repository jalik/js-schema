/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { ERROR_FIELD_INVALID } from '../errors.js'

class FieldError extends Error {
  public field: string
  public path: string
  public reason: string

  constructor (field: string, path: string, reason: string = ERROR_FIELD_INVALID) {
    super(`The field "${path}" is not valid.`)
    Object.setPrototypeOf(this, FieldError.prototype)
    this.field = field
    this.path = path
    this.reason = reason
  }
}

export default FieldError
