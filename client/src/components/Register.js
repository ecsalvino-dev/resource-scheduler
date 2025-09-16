import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { registerUser } from '../actions/userActions';
import { clearErrors } from '../actions/errorActions';
import TextFieldGroup from './common/TextFieldGroup';
import SelectListGroup from './common/SelectListGroup';

class Register extends Component {
    constructor() {
        super();
        this.state = {
            username: '',
            password: '',
            password2: '',
            firstName: '',
            lastName: '',
            email: '',
            role: '',
            formSent: false
        };

        this.onChange = this.onChange.bind(this);
        this.onSubmit = this.onSubmit.bind(this);
    }

    componentWillUnmount() {
        this.props.clearErrors();
    }

    onChange(e) {
        this.setState({[e.target.name]: e.target.value});
    }

    onSubmit(e) {
        e.preventDefault();

        const data = {
            username: this.state.username,
            password: this.state.password,
            password2: this.state.password2,
            firstName: this.state.firstName,
            lastName: this.state.lastName,
            email: this.state.email,
            role: this.state.role,
            approved: false
        };

        this.props.registerUser(data, () => {
            this.setState({formSent: true});
        });
    }

    render() {
        const { errors } = this.props;
        const roles = [
            { label: 'Select role', value: 0},
            { label: 'Administrator', value: 'administrator'},
            { label: 'Project Manager', value: 'manager'},
            { label: 'Developer', value: 'developer'}
        ];
        const formToggle = this.state.formSent ? "d-none" : "d-block";
        const confirmationToggle = this.state.formSent ? "d-block" : "d-none";

        return (
            <div className="login">
                <div className="container">
                    
                <div className={formToggle}>
                <div className="row">
                    <div className="col-md-8 m-auto">
                        <h1 className="display-4 text-center">Register</h1>
                        <p className="lead text-center">Sign up for an account</p>
                        <form onSubmit={this.onSubmit}>
                            <TextFieldGroup 
                                placeholder="Username"
                                name="username"
                                value={this.state.username}
                                onChange={this.onChange}
                                error={errors.username}
                            />
                            <TextFieldGroup 
                                placeholder="Password"
                                name="password"
                                type="password"
                                value={this.state.password}
                                onChange={this.onChange}
                                error={errors.password}
                            />
                            <TextFieldGroup 
                                placeholder="Confirm Password"
                                name="password2"
                                type="password"
                                value={this.state.password2}
                                onChange={this.onChange}
                                error={errors.password2}
                            />
                            <TextFieldGroup 
                                placeholder="First Name"
                                name="firstName"
                                value={this.state.firstName}
                                onChange={this.onChange}
                                error={errors.firstName}
                            />
                            <TextFieldGroup 
                                placeholder="Last Name"
                                name="lastName"
                                value={this.state.lastName}
                                onChange={this.onChange}
                                error={errors.lastName}
                            />
                            <TextFieldGroup 
                                placeholder="Email"
                                name="email"
                                value={this.state.email}
                                onChange={this.onChange}
                                error={errors.email}
                            />
                            <SelectListGroup 
                                placeholder="Role"
                                name="role"
                                value={this.state.role}
                                onChange={this.onChange}
                                options={roles}
                                error={errors.role}
                            />
                            <input type="submit" className="btn btn-info btn-block mt-4" />
                        </form>
                    </div>
                </div>
                </div>
                <div className={confirmationToggle}>
                <div className="row">
                    <div className="col-md-8 m-auto">
                        <p className="lead text-center">You will receive an email once your registration has been approved.</p>
                    </div>
                </div>
                </div>

                </div>
            </div>
        )
    }
}

Register.propTypes = {
    registerUser: PropTypes.func.isRequired,
    errors: PropTypes.object.isRequired,
    clearErrors: PropTypes.func.isRequired
};

const mapStateToProps = state => ({
    errors: state.errors
});

export default connect(mapStateToProps, { registerUser, clearErrors })(Register);