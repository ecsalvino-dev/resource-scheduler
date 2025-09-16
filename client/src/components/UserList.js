import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import Spinner from './common/Spinner';
import UserListItem from './UserListItem';
import UserListModal from './UserListModal';
import { getUsers, deleteUser, approveUser } from '../actions/userActions';
import { clearErrors } from '../actions/errorActions';

class UserList extends Component {
    constructor() {
        super();
        this.state = {
            modalUser: '',
            modalMode: '',
            modalVisible: false
        };

        this.getUser = this.getUser.bind(this);
        this.newUser = this.newUser.bind(this);
        this.editUser = this.editUser.bind(this);
        this.deleteUser = this.deleteUser.bind(this);
        this.changePasswordUser = this.changePasswordUser.bind(this);
        this.approveUser = this.approveUser.bind(this);
        this.closeModal = this.closeModal.bind(this);
    }

    componentDidMount() {
        this.props.getUsers();
    }

    getUser(userId) {
        const { users } = this.props.users;
        let user = null;
        for (let i = 0; i < users.length; i++) {
            if (users[i]._id === userId) {
                user = users[i];
                break;
            }
        }
        return user;
    }

    newUser() {
        this.setState({
            modalUser: '',
            modalMode: 1,
            modalVisible: true
        });
    }

    editUser(userId) {
        const user = this.getUser(userId);
        this.setState({
            modalUser: user,
            modalMode: 2,
            modalVisible: true
        });
    }

    deleteUser(userId) {
        this.props.deleteUser(userId);
    }

    changePasswordUser(userId) {
        const user = this.getUser(userId);
        this.setState({
            modalUser: user,
            modalMode: 3,
            modalVisible: true
        });
    }

    approveUser(userId) {
        this.props.approveUser(userId);
    }

    closeModal() {
        this.setState({
            modalVisible: false
        });
        this.props.clearErrors();
    }

    render() {
        const { users } = this.props.users;
        let userList;

        if (users === null) {
            userList = <Spinner />;
        } else {
            if (users.length > 0) {
                userList = users.map(user => (
                    <UserListItem key={user._id} user={user} editUser={this.editUser} deleteUser={this.deleteUser} changePasswordUser={this.changePasswordUser} approveUser={this.approveUser} />
                ));
            } else {
                userList = <h5 className="text-center mt-4 mb-5">No users found</h5>;
            }
        }

        return (
            <div className="users container">
                <h2 className="text-center">
                    USERS
                </h2>
                <button className="btn btn-primary btn-md mb-2" onClick={this.newUser}>
                    New User
                </button>
                <UserListModal visible={this.state.modalVisible} user={this.state.modalUser} mode={this.state.modalMode} closeModal={this.closeModal} />
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Username</th>
                            <th className="d-none d-md-table-cell">Name</th>
                            <th className="d-none d-md-table-cell">Email</th>
                            <th className="d-none d-md-table-cell">Role</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {userList}
                    </tbody>
                </table>
            </div>
        );
    }
}

UserList.propTypes = {
    getUsers: PropTypes.func.isRequired,
    deleteUser: PropTypes.func.isRequired,
    approveUser: PropTypes.func.isRequired,
    users: PropTypes.object.isRequired,
    clearErrors: PropTypes.func.isRequired
};

const mapStateToProps = state => ({
    users: state.users
});

export default connect(mapStateToProps, { getUsers, deleteUser, approveUser, clearErrors })(UserList);