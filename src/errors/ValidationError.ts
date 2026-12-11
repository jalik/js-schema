/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { ERROR_VALIDATION } from '../errors.js'
import FieldError from './FieldError.js'

export interface FieldErrors {
  [key: string]: FieldError;
}

class ValidationError extends Error {
  public errors: FieldErrors

  public reason: string

  constructor (
    errors: FieldErrors,
    message = 'Object is not valid',
    reason: string = ERROR_VALIDATION
  ) {
    super(message)
    Object.setPrototypeOf(this, ValidationError.prototype)
    this.errors = errors
    this.reason = reason
  }
}

export default ValidationError
