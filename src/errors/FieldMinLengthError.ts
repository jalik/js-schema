/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { ERROR_FIELD_MIN_LENGTH } from '../errors.js'
import FieldError from './FieldError.js'

class FieldMinLengthError extends FieldError {
  public minLength: number

  constructor (field: string, minLength: number, path: string) {
    super(field, path, ERROR_FIELD_MIN_LENGTH)
    Object.setPrototypeOf(this, FieldMinLengthError.prototype)
    this.minLength = minLength
    this.message = `The field "${path}" must have a length that is greater than or equal to ${minLength}.`
  }
}

export default FieldMinLengthError
