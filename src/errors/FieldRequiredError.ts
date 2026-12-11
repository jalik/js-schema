/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { ERROR_FIELD_REQUIRED } from '../errors.js'
import FieldError from './FieldError.js'

class FieldRequiredError extends FieldError {
  constructor (field: string, path: string) {
    super(field, path, ERROR_FIELD_REQUIRED)
    Object.setPrototypeOf(this, FieldRequiredError.prototype)
    this.message = `The field "${path}" is required.`
  }
}

export default FieldRequiredError
