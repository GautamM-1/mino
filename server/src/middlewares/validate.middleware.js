import ApiError from "../utils/ApiError.js";

function formatZodIssues(issues = []) {
  return issues.map((issue) => ({
    field: issue.path.join(".") || "request",
    message: issue.message,
  }));
}

export const validate = (schemas = {}) => (req, res, next) => {
  const errors = [];

  if (schemas.params) {
    const parsed = schemas.params.safeParse(req.params);
    if (!parsed.success) {
      errors.push(...formatZodIssues(parsed.error.issues));
    } else {
      req.params = parsed.data;
    }
  }

  if (schemas.query) {
    const parsed = schemas.query.safeParse(req.query);
    if (!parsed.success) {
      errors.push(...formatZodIssues(parsed.error.issues));
    } else {

      req.validatedQuery = parsed.data;
    }
  }

  if (schemas.body) {
    const parsed = schemas.body.safeParse(req.body ?? {});
    if (!parsed.success) {
      errors.push(...formatZodIssues(parsed.error.issues));
    } else {
      req.body = parsed.data;
    }
  }

  if (errors.length > 0) {
    return next(new ApiError(400, "Validation failed", errors));
  }

  return next();
};
