/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { ERROR_FIELD_DENIED } from '../errors.js'
import FieldError from './FieldError.js'

class FieldDeniedError extends FieldError {
  public denied: any[]

  constructor (field: string, denied: any[], path: string) {
    super(field, path, ERROR_FIELD_DENIED)
    Object.setPrototypeOf(this, FieldDeniedError.prototype)
    this.denied = denied
    this.message = `The field "${path}" must not be one of: ${denied}.`
  }
}

export default FieldDeniedError
