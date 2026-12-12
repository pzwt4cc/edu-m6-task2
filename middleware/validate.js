const {
  CREATE_TASK_VALIDATION_SCHEMA,
  UPDATE_TASK_VALIDATION_SCHEMA,
} = require("../utils/validationSchema");

module.exports.validationTaskOnCreate = async (req, res, next) => {
  const { body } = req;

  try {
    const validatedTask = await CREATE_TASK_VALIDATION_SCHEMA.validate(body);
    req.body = validatedTask;
    next();
  } catch (e) {
    res.status(422).send("Validate Error");
  }
};

module.exports.validationTaskOnUpdate = async (req, res, next) => {
  const { body } = req;

  try {
    const validatedTask = await UPDATE_TASK_VALIDATION_SCHEMA.validate(body);
    req.body = validatedTask;
    next();
  } catch (e) {
    res.status(422).send("Validate Error");
  }
};
