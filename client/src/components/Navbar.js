import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { logoutUser } from '../actions/authActions';
import { clearTickets, clearTicket } from '../actions/ticketActions';
import { clearUsers } from '../actions/userActions';

class Navbar extends Component {
    onLogoutClick(e) {
        e.preventDefault();
        this.props.clearTickets();
        this.props.clearTicket();
        this.props.clearUsers();
        this.props.logoutUser();
    };

    render() {
        const { isAuthenticated, user } = this.props.auth;
        const isAdmin = user.role === 'administrator' ? true : false;

        const userMgmtLink = (
            <Link className="nav-link" to="/users"> Users </Link>
        );

        const reportsLink = (
            <Link className="nav-link" to="/reports"> Reports </Link>
        );
        
        const changePassLink = (
            <li className="nav-item">
                <Link className="nav-link" to="/changepassword"> Change Password </Link>
            </li>
        );

        const authLinks = (
            <ul className="navbar-nav">
                {navigator.onLine ? changePassLink : ''}
                <li className="nav-item">
                    <a href="/" className="nav-link" onClick={this.onLogoutClick.bind(this)}>Log Out</a>
                </li>
            </ul>
        );

        const guestLinks = (
            <ul className="navbar-nav">
                <li className="nav-item">
                    <Link className="nav-link" to="/">Login</Link>
                </li>
            </ul>
        );

        return (
            <nav className="navbar navbar-expand-sm navbar-dark bg-dark mb-4">
                <div className="container">
                <Link className="navbar-brand" to="/">Resource Planner</Link>
                <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#mobile-nav">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="mobile-nav">
                    <ul className="navbar-nav mr-auto">
                        <li className="nav-item">
                            {navigator.onLine && isAdmin ? userMgmtLink : ''}
                        </li>
                        <li className="nav-item">
                            {navigator.onLine && isAdmin ? reportsLink : ''}
                        </li>
                    </ul>
                    {isAuthenticated ? authLinks : guestLinks}
                </div>
                </div>
            </nav>
        );
    };
};

Navbar.propTypes = {
    logoutUser: PropTypes.func.isRequired,
    clearUsers: PropTypes.func.isRequired,
    clearTickets: PropTypes.func.isRequired,
    clearTicket: PropTypes.func.isRequired,
    auth: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
    auth: state.auth
});

export default connect(mapStateToProps, { logoutUser, clearUsers, clearTickets, clearTicket })(Navbar);