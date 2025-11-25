const { Validator } = require("node-input-validator");

const validate = async (data, schema) => {
    const validator = new Validator(data, schema);
    const err = await validator.check();

    if (!err) {
        throw {
            code: 400,
            error: validator.errors,
        };
    }
};

module.exports = { validate };