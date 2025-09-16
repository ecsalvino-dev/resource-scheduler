const validator = require('validator');
const isEmpty = require('./is-empty');

module.exports = function validatePasswordInput(data) {
    let errors = {}; 

    data.password = !isEmpty(data.password) ? data.password : '';
    data.password2 = !isEmpty(data.password2) ? data.password2 : '';

    /* password */
    if (validator.isEmpty(data.password)) {
        errors.password = 'Field is required';
    }

    /* password2 */
    if (!validator.equals(data.password, data.password2)) {
        errors.password2 = 'Passwords must match';
    }

    if (validator.isEmpty(data.password2)) {
        errors.password2 = 'Field is required';
    }

    return {
        errors,
        isValid: isEmpty(errors)
    };
};