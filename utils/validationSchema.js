const yup = require("yup");

module.exports.CREATE_TASK_VALIDATION_SCHEMA = yup.object({
  body: yup.string().trim().min(3).max(64).required(),
  deadline: yup.date().required(),
});

module.exports.UPDATE_TASK_VALIDATION_SCHEMA = yup.object({
  body: yup.string().trim().min(3).max(64),
  deadline: yup.date(),
  isDone: yup.boolean(),
});
