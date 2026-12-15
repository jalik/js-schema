/*
 * The MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import Schema from '../src/Schema.js'
import SchemaField from '../src/SchemaField.js'

const StringSchema = new Schema({
  string: { type: 'string' },
})

const BaseSchema = new Schema({
  nested: { type: StringSchema },
  nestedArray: { type: 'array', items: { type: StringSchema } },
  strings: { type: ['string'] },
})

type IsEqual<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false
type Assert<T extends true> = T

const nestedField: SchemaField<{ type: 'string' }> = BaseSchema.getField('nested.string')
const nestedArrayField: SchemaField<{ type: 'string' }> =
  BaseSchema.getField('nestedArray[0].string')
const bracketField: SchemaField<{ type: 'string' }> = BaseSchema.getField('nestedArray[0][string]')
const indexedArrayField: SchemaField<{ type: 'string'[] }> = BaseSchema.getField('strings[0]')
const fullyBracketedField: SchemaField<{ type: 'string' }> = BaseSchema.getField(
  '[nestedArray][0][string]',
)

const nestedFieldType: Assert<IsEqual<typeof nestedField, typeof StringSchema.fields.string>> = true
const nestedArrayFieldType: Assert<
  IsEqual<typeof nestedArrayField, typeof StringSchema.fields.string>
> = true
const arrayFieldType: Assert<IsEqual<typeof indexedArrayField, typeof BaseSchema.fields.strings>> =
  true

// @ts-expect-error unknown nested fields are not valid paths
BaseSchema.getField('nested.unknown')
// @ts-expect-error unknown array item fields are not valid paths
BaseSchema.getField('nestedArray[0].unknown')

void [
  nestedField,
  nestedArrayField,
  bracketField,
  indexedArrayField,
  fullyBracketedField,
  nestedFieldType,
  nestedArrayFieldType,
  arrayFieldType,
]
