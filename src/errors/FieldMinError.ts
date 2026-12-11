/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { ERROR_FIELD_MIN } from '../errors.js'
import FieldError from './FieldError.js'
import { FieldMinMax } from '../checks.js'

class FieldMinError extends FieldError {
  public min: FieldMinMax

  constructor (field: string, min: FieldMinMax, path: string) {
    super(field, path, ERROR_FIELD_MIN)
    Object.setPrototypeOf(this, FieldMinError.prototype)
    this.min = min
    this.message = `The field "${path}" must be greater than or equal to ${min}.`
  }
}

export default FieldMinError
