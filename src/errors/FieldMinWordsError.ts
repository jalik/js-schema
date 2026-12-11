/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { ERROR_FIELD_MIN_WORDS } from '../errors.js'
import FieldError from './FieldError.js'

class FieldMinWordsError extends FieldError {
  public minWords: number

  constructor (field: string, minWords: number, path: string) {
    super(field, path, ERROR_FIELD_MIN_WORDS)
    Object.setPrototypeOf(this, FieldMinWordsError.prototype)
    this.minWords = minWords
    this.message = `The field "${path}" must contain at least ${minWords} words.`
  }
}

export default FieldMinWordsError
