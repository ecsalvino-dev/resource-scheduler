import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import TextFieldGroup from './common/TextFieldGroup';
import SelectListGroup from './common/SelectListGroup';
import { createUser, updateUser, changePasswordUser } from '../actions/userActions';

class UserListModal extends Component {
    constructor() {
        super();
        this.state = {
            username: '',
            password: '',
            password2: '',
            firstName: '',
            lastName: '',
            email: '',
            role: ''
        };

        this.onChange = this.onChange.bind(this);
        this.saveUserData = this.saveUserData.bind(this);
        this.setUserData = this.setUserData.bind(this);
        this.clearUserData = this.clearUserData.bind(this);
    }

    componentDidUpdate(prevProps, prevState) {
        const { user, mode } = this.props; 
        if (user !== prevProps.user) {
            if (mode === 2) {
                this.setUserData();
            } else {
                this.clearUserData();
            }
        }
    }

    onChange(e) {
        this.setState({[e.target.name]: e.target.value});
    }

    saveUserData() {
        const userId = this.props.user._id;
        const { mode } = this.props;
        const user = {
            username: this.state.username,
            password: this.state.password,
            password2: this.state.password2,
            firstName: this.state.firstName,
            lastName: this.state.lastName,
            email: this.state.email,
            role: this.state.role,
            approved: true
        };
        
        if (mode === 1) {
            this.props.createUser(user, () => {
                this.props.closeModal();
            });
        } else if (mode === 2) {
            this.props.updateUser(userId, user, () => {
                this.props.closeModal();
            });
        } else if (mode === 3) {
            this.props.changePasswordUser(userId, user, () => {
                this.props.closeModal();
            });
        }
    }

    setUserData() {
        const { user } = this.props;
        this.setState({
            username: user.username,
            password: user.password,
            password2: user.password,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role
        });
    }

    clearUserData() {
        this.setState({
            username: '',
            password: '',
            password2: '',
            firstName: '',
            lastName: '',
            email: '',
            role: ''
        });
    }

    render() {
        const { visible, mode, closeModal, errors } = this.props;
        const displayToggle = visible ? "modal d-block" : "modal d-none";
        const usernameInput = (
            <TextFieldGroup
                placeholder="Username"
                name="username"
                value={this.state.username}
                onChange={this.onChange}
                error={errors.username}
            />
        );
        const passwordInput = (
            <div>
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
            </div>
        );
        const nameInput = (
            <div>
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
            </div>
        );
        const emailInput = (
            <TextFieldGroup 
                placeholder="Email"
                name="email"
                value={this.state.email}
                onChange={this.onChange}
                error={errors.email}
            />
        );
        const roles = [
            { label: 'Select role', value: 0},
            { label: 'Administrator', value: 'administrator'},
            { label: 'Project Manager', value: 'manager'},
            { label: 'Developer', value: 'developer'}
        ];
        const roleInput = (
            <SelectListGroup 
                placeholder="Role"
                name="role"
                value={this.state.role}
                onChange={this.onChange}
                options={roles}
                error={errors.role}
            />
        );
        let title = '';
        let fields = '';
        switch(mode) {
            case 1:
                title = 'NEW USER';
                fields = (
                    [usernameInput,
                    passwordInput,
                    nameInput,
                    emailInput,
                    roleInput]
                );
                break;
            case 2:
                title = 'EDIT USER';
                fields = (
                    [usernameInput,
                    nameInput,
                    emailInput,
                    roleInput]
                );
                break;
            case 3:
                title = 'CHANGE PASSWORD';
                fields = (
                    passwordInput
                );
                break;
            default:
                break;
        }

        return (
            <div className={displayToggle}>
                <section className="modal-main">
                    <h4 className="text-center mb-3">
                        { title }
                    </h4>
                    <div>
                        {fields}
                        <button className="btn btn-success btn-md" onClick={this.saveUserData}>Submit</button>
                        <button className="btn btn-secondary btn-md float-right" onClick={closeModal}>Cancel</button>
                    </div>
                </section>
            </div>
        );
    }
}

UserListModal.propTypes = {
    createUser: PropTypes.func.isRequired,
    updateUser: PropTypes.func.isRequired,
    changePasswordUser: PropTypes.func.isRequired,
    errors: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
    errors: state.errors
});

export default connect(mapStateToProps, { createUser, updateUser, changePasswordUser })(UserListModal);