const validator = require('validator');
const isEmpty = require('./is-empty');

module.exports = function validateCommentInput(data) {
    let errors = {}; 

    data.comment = !isEmpty(data.comment) ? data.comment: '';

    /* comment */
    if (validator.isEmpty(data.comment)) {
        errors.comment = 'Field is required';
    }

    return {
        errors,
        isValid: isEmpty(errors)
    };
};