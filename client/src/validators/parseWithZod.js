export function parseWithZod(schema, values) {
  const result = schema.safeParse(values)

  if (result.success) {
    return { success: true, data: result.data, fieldErrors: {} }
  }

  const fieldErrors = {}
  for (const issue of result.error.issues) {
    const key = issue.path[0] || 'form'
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message
    }
  }

  return { success: false, data: null, fieldErrors }
}

export function mapApiErrors(errors = []) {
  const fieldErrors = {}
  for (const issue of errors) {
    if (issue?.field && !fieldErrors[issue.field]) {
      fieldErrors[issue.field] = issue.message
    }
  }
  return fieldErrors
}
