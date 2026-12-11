/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { ERROR_FIELD_MULTIPLE_OF } from '../errors.js'
import FieldError from './FieldError.js'

class FieldMultipleOfError extends FieldError {
  public multipleOf: number

  constructor (field: string, multipleOf: number, path: string) {
    super(field, path, ERROR_FIELD_MULTIPLE_OF)
    Object.setPrototypeOf(this, FieldMultipleOfError.prototype)
    this.multipleOf = multipleOf
    this.message = `The field "${path}" must be a multiple of ${multipleOf}.`
  }
}

export default FieldMultipleOfError
