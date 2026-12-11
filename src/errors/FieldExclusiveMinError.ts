/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { ERROR_FIELD_EXCLUSIVE_MINIMUM } from '../errors.js'
import FieldError from './FieldError.js'
import { FieldMinMax } from '../checks.js'

class FieldExclusiveMinimumError extends FieldError {
  public min: FieldMinMax

  constructor (field: string, min: FieldMinMax, path: string) {
    super(field, path, ERROR_FIELD_EXCLUSIVE_MINIMUM)
    Object.setPrototypeOf(this, FieldExclusiveMinimumError.prototype)
    this.min = min
    this.message = `The field "${path}" must be greater than ${min}.`
  }
}

export default FieldExclusiveMinimumError
