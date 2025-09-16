import React from 'react';
import classnames from 'classnames';
import PropTypes from 'prop-types';

const TextAreaFieldGroup = ({
    name,
    placeholder,
    value,
    error,
    info,
    onChange
}) => {
    return (
        <div className="form-group">
            <label for={name}>{name.charAt(0).toUpperCase() + name.slice(1)}</label>
            <textarea
                className={classnames('form-control', {
                'is-invalid': error
                })}
                placeholder={placeholder}
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                rows='3'
            />
            {info && <small className="form-text text-muted">{info}</small>}
            {error && <div className="invalid-feedback">{error}</div>}
        </div>
    );
};

TextAreaFieldGroup.propTypes = {
    name: PropTypes.string.isRequired,
    placeholder: PropTypes.string,
    value: PropTypes.string.isRequired,
    info: PropTypes.string,
    error: PropTypes.string,
    onChange: PropTypes.func.isRequired
};

export default TextAreaFieldGroup;