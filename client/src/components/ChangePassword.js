import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { changePasswordUser } from '../actions/userActions';
import { clearErrors } from '../actions/errorActions';
import TextFieldGroup from './common/TextFieldGroup';

class ChangePassword extends Component {
    constructor() {
        super();
        this.state = {
            password: '',
            password2: '',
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

        const { user } = this.props.auth;

        const password = {
            password: this.state.password,
            password2: this.state.password2
        };

        this.props.changePasswordUser(user.id, password, () => {
            this.setState({formSent: true});
        });
    }

    render() {
        const { errors } = this.props;
        const formToggle = this.state.formSent ? "d-none" : "d-block";
        const confirmationToggle = this.state.formSent ? "d-block" : "d-none";

        return ( 
            <div className="login">
                <div className="container">

                <div className={formToggle}>
                <div className="row">
                    <div className="col-md-8 m-auto">
                    <h2 className="text-center">
                        CHANGE PASSWORD
                    </h2>
                    <form onSubmit={this.onSubmit}>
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
                        <input type="submit" className="btn btn-info btn-block mt-4" />
                    </form>
                    </div>
                </div>
                </div>

                <div className={confirmationToggle}>
                <div className="row">
                    <div className="col-md-8 m-auto">
                        <p className="lead text-center">Password successfully changed.</p>
                    </div>
                </div>
                </div>

                </div>
            </div>
        )
    }
}

ChangePassword.propTypes = {
    changePasswordUser: PropTypes.func.isRequired,
    auth: PropTypes.object.isRequired,
    errors: PropTypes.object.isRequired,
    clearErrors: PropTypes.func.isRequired
};

const mapStateToProps = state => ({
    auth: state.auth,
    errors: state.errors
});

export default connect(mapStateToProps, { changePasswordUser, clearErrors })(ChangePassword);