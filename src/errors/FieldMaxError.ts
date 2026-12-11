/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { ERROR_FIELD_MAX } from '../errors.js'
import FieldError from './FieldError.js'
import { FieldMinMax } from '../checks.js'

class FieldMaxError extends FieldError {
  public max: FieldMinMax

  constructor (field: string, max: FieldMinMax, path: string) {
    super(field, path, ERROR_FIELD_MAX)
    Object.setPrototypeOf(this, FieldMaxError.prototype)
    this.max = max
    this.message = `The field "${path}" must be lesser than or equal to ${max}.`
  }
}

export default FieldMaxError
