/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import errors, {
  ERROR_FIELD_ALLOWED,
  ERROR_FIELD_DENIED,
  ERROR_FIELD_FORMAT,
  ERROR_FIELD_INVALID,
  ERROR_FIELD_LENGTH,
  ERROR_FIELD_MAX,
  ERROR_FIELD_MAX_ITEMS,
  ERROR_FIELD_MAX_LENGTH,
  ERROR_FIELD_MAX_WORDS,
  ERROR_FIELD_MIN,
  ERROR_FIELD_MIN_ITEMS,
  ERROR_FIELD_MIN_LENGTH,
  ERROR_FIELD_MIN_WORDS,
  ERROR_FIELD_MULTIPLE_OF,
  ERROR_FIELD_PATTERN,
  ERROR_FIELD_REQUIRED,
  ERROR_FIELD_TYPE,
  ERROR_FIELD_UNIQUE_ITEMS,
  ERROR_FIELD_UNKNOWN,
  ERROR_VALIDATION,
} from './errors.js'
import FieldError from './errors/FieldError.js'
import { getErrorMessage, setLocaleMessages } from './locale.js'
import Schema from './Schema.js'
import SchemaField from './SchemaField.js'

export type {
  FieldFormat,
  FieldMinMax,
  FieldPattern,
  FieldType,
  FieldItems,
  Computable,
} from './checks.js'
export type { ErrorMessages } from './errors.js'
export type { LocaleData } from './locale.js'
export type { PartialFields, RequiredFields } from './Schema.js'
export type { FieldProperties } from './SchemaField.js'

export {
  ERROR_FIELD_ALLOWED,
  ERROR_FIELD_DENIED,
  ERROR_FIELD_FORMAT,
  ERROR_FIELD_INVALID,
  ERROR_FIELD_LENGTH,
  ERROR_FIELD_MAX,
  ERROR_FIELD_MAX_ITEMS,
  ERROR_FIELD_MAX_LENGTH,
  ERROR_FIELD_MAX_WORDS,
  ERROR_FIELD_MIN,
  ERROR_FIELD_MIN_ITEMS,
  ERROR_FIELD_MIN_LENGTH,
  ERROR_FIELD_MIN_WORDS,
  ERROR_FIELD_MULTIPLE_OF,
  ERROR_FIELD_PATTERN,
  ERROR_FIELD_REQUIRED,
  ERROR_FIELD_TYPE,
  ERROR_FIELD_UNIQUE_ITEMS,
  ERROR_FIELD_UNKNOWN,
  ERROR_VALIDATION,
  errors,
  FieldError,
  Schema,
  SchemaField,
  getErrorMessage,
  setLocaleMessages,
}
