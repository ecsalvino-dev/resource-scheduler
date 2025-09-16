import React, { Component } from 'react';

class UserListItem extends Component {
    editUserListItem() {
        this.props.editUser(this.props.user._id); 
    }

    deleteUserListItem() {
        this.props.deleteUser(this.props.user._id);
    }

    changePasswordUser() {
        this.props.changePasswordUser(this.props.user._id);
    }

    approveUser() {
        this.props.approveUser(this.props.user._id);
    }

    render() {
        const { user } = this.props;
        const approveButton = (
            <button className="btn btn-success btn-sm mr-1 mb-1" onClick={this.approveUser.bind(this)}>
                Approve
            </button>
        );

        return (
            <tr>
                <td>{user.username}</td>
                <td className="d-none d-md-table-cell">{user.firstName} {user.lastName}</td>
                <td className="d-none d-md-table-cell">{user.email}</td>
                <td className="d-none d-md-table-cell">{user.role}</td>
                <td>
                    <div className="float-right">
                        { user.approved ? '' : approveButton }
                        <button className="btn btn-secondary btn-sm mr-1 mb-1" onClick={this.editUserListItem.bind(this)}>
                            Edit
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={this.deleteUserListItem.bind(this)}>
                            Delete
                        </button>
                    </div>
                </td>
            </tr>
        );
    }
};

export default UserListItem;