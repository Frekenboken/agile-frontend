import { useForm as veeForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'

export function useForm(schema, onSubmit) {
  const { handleSubmit, errors, isSubmitting, resetForm } = veeForm({
    validationSchema: toTypedSchema(schema)
  })

  const submit = handleSubmit(async (values) => {
    try {
      await onSubmit(values)
      resetForm()
    } catch (error) {
      console.error('Form submission error:', error)
    }
  })

  return {
    submit,
    errors,
    isSubmitting,
    resetForm
  }
}