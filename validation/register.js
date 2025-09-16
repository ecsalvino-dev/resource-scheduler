const validator = require('validator');
const isEmpty = require('./is-empty');

module.exports = function validateRegisterInput(data) {
    let errors = {}; 

    data.username = !isEmpty(data.username) ? data.username : '';
    data.password = !isEmpty(data.password) ? data.password : '';
    data.password2 = !isEmpty(data.password2) ? data.password2 : '';
    data.firstName = !isEmpty(data.firstName) ? data.firstName : '';
    data.lastName = !isEmpty(data.lastName) ? data.lastName : '';
    data.email = !isEmpty(data.email) ? data.email : '';
    data.role = !isEmpty(data.role) ? data.role : '';

    /* username */
    if (validator.isEmpty(data.username)) {
        errors.username = 'Field is required';
    }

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

    /* email */
    if (validator.isEmpty(data.email)) {
        errors.email = 'Field is required';
    }

    /* first name */
    if (validator.isEmpty(data.firstName)) {
        errors.firstName = 'Field is required';
    }

    /* last name */
    if (validator.isEmpty(data.lastName)) {
        errors.lastName = 'Field is required';
    }

    /* role */
    if (validator.isEmpty(data.role)) {
        errors.role = 'Field is required';
    }

    return {
        errors,
        isValid: isEmpty(errors)
    };
};