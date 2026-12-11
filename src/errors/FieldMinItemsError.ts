/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { ERROR_FIELD_MIN_ITEMS } from '../errors.js'
import FieldError from './FieldError.js'

class FieldMinItemsError extends FieldError {
  public minItems: number

  constructor (field: string, minItems: number, path: string) {
    super(field, path, ERROR_FIELD_MIN_ITEMS)
    Object.setPrototypeOf(this, FieldMinItemsError.prototype)
    this.minItems = minItems
    this.message = `The field "${path}" must contain at least ${minItems} items.`
  }
}

export default FieldMinItemsError
