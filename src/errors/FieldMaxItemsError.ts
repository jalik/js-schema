/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { ERROR_FIELD_MAX_ITEMS } from '../errors.js'
import FieldError from './FieldError.js'

class FieldMaxItemsError extends FieldError {
  public maxItems: number

  constructor (field: string, maxItems: number, path: string) {
    super(field, path, ERROR_FIELD_MAX_ITEMS)
    Object.setPrototypeOf(this, FieldMaxItemsError.prototype)
    this.maxItems = maxItems
    this.message = `The field "${path}" must contain at most ${maxItems} items.`
  }
}

export default FieldMaxItemsError
