const validator = require('validator');
const isEmpty = require('./is-empty');

module.exports = function validateAttachmentInput(data) {
    let errors = {}; 

    data.attachment = !isEmpty(data.attachment) ? data.attachment: '';

    /* attachment */
    if (validator.isEmpty(data.attachment)) {
        errors.attachment = 'Field is required';
    }

    return {
        errors,
        isValid: isEmpty(errors)
    };
};