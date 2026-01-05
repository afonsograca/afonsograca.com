import { type RemoteFormField, type RemoteFormFieldValue, } from '@sveltejs/kit'

export const bindableValue = <T extends RemoteFormFieldValue,>(field: RemoteFormField<T>,) => ({
  get value() {
    return field.value()
  },
  set value(value: T,) {
    field.set(value,)
  },
})
