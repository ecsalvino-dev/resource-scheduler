const validator = require('validator');
const isEmpty = require('./is-empty');

module.exports = function validateTicketInput(data) {
    let errors = {}; 

    data.project = !isEmpty(data.project) ? data.project : '';
    data.subject = !isEmpty(data.subject) ? data.subject : '';
    data.body = !isEmpty(data.body) ? data.body : '';
    data.assignee = !isEmpty(data.assignee) ? data.assignee : '';
    data.timeAllocation = !isEmpty(data.timeAllocation) ? data.timeAllocation : '';

    /* project */
    if (validator.isEmpty(data.project)) {
        errors.project = 'Field is required';
    }

    /* subject */
    if (validator.isEmpty(data.subject)) {
        errors.subject = 'Field is required';
    }

    /* body */
    if (validator.isEmpty(data.body)) {
        errors.body = 'Field is required';
    }

    /* assignee */
    if (validator.isEmpty(data.assignee)) {
        errors.assignee = 'Field is required';
    }

    /* timeAllocation */
    if (validator.isEmpty(data.timeAllocation)) {
        errors.timeAllocation = 'Field is required';
    } else if (!validator.isNumeric(data.timeAllocation)) {
        errors.timeAllocation = 'Input must be numeric';
    }

    return {
        errors,
        isValid: isEmpty(errors)
    };
};