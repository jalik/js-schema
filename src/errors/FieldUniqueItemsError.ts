/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { ERROR_FIELD_UNIQUE_ITEMS } from '../errors.js'
import FieldError from './FieldError.js'

class FieldUniqueItemsError extends FieldError {
  constructor (field: string, path: string) {
    super(field, path, ERROR_FIELD_UNIQUE_ITEMS)
    Object.setPrototypeOf(this, FieldUniqueItemsError.prototype)
    this.message = `The field "${path}" must contain unique items.`
  }
}

export default FieldUniqueItemsError
