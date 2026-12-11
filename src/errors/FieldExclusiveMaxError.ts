/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { ERROR_FIELD_EXCLUSIVE_MAXIMUM } from '../errors.js'
import FieldError from './FieldError.js'
import { FieldMinMax } from '../checks.js'

class FieldExclusiveMaximumError extends FieldError {
  public max: FieldMinMax

  constructor (field: string, max: FieldMinMax, path: string) {
    super(field, path, ERROR_FIELD_EXCLUSIVE_MAXIMUM)
    Object.setPrototypeOf(this, FieldExclusiveMaximumError.prototype)
    this.max = max
    this.message = `The field "${path}" must be lesser than ${max}.`
  }
}

export default FieldExclusiveMaximumError
