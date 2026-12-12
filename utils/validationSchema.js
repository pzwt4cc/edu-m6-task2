const yup = require("yup");

module.exports.CREATE_TASK_VALIDATION_SCHEMA = yup.object({
  body: yup.string().trim().min(3).max(64).required(),
  deadline: yup
    .string()
    .trim()
    .min(10)
    .max(10)
    .matches(/^\d{4}-\d{2}-\d{2}$/)
    .required(),
});

module.exports.UPDATE_TASK_VALIDATION_SCHEMA = yup.object({
  body: yup.string().trim().min(3).max(64),
  deadline: yup
    .string()
    .trim()
    .min(10)
    .max(10)
    .matches(/^\d{4}-\d{2}-\d{2}$/),
  isDone: yup.boolean(),
});
