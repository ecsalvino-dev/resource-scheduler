import axios from 'axios';

import { GET_USERS, CLEAR_USERS, CREATE_USER, UPDATE_USER, DELETE_USER, GET_ERRORS } from './types';

export const getUsers = () => dispatch => {
    axios.get('/api/users')
        .then(res =>
            dispatch({
                type: GET_USERS,
                payload: res.data
            })
        )
        .catch(err =>
            dispatch({
                type: GET_ERRORS,
                payload: err.response.data
            })
        );
};

export const createUser = (user, callback) => dispatch => {
    axios.post('/api/users', user)
        .then(res => {
            dispatch({
                type: CREATE_USER,
                payload: res.data
            });
            callback(); 
        })
        .catch(err => 
            dispatch({
                type: GET_ERRORS,
                payload: err.response.data
            })
        );
};

export const updateUser = (userId, user, callback) => dispatch => {
    axios.put('/api/users/' + userId, user)
    .then(res => {
        dispatch({
            type: UPDATE_USER,
            payload: res.data
        });
        callback();
    })
    .catch(err => 
        dispatch({
            type: GET_ERRORS,
            payload: err.response.data
        })
    );
};


export const changePasswordUser = (userId, password, callback) => dispatch => {
    axios.put('/api/users/password/' + userId, password)
    .then(res => {
        dispatch({
            type: UPDATE_USER,
            payload: res.data
        });
        callback();
    })
    .catch(err => 
        dispatch({
            type: GET_ERRORS,
            payload: err.response.data
        })
    );
};

export const deleteUser = userId => dispatch => {
    if (window.confirm('Are you sure you want to delete this user?')) {
    axios.delete('/api/users/' + userId)
        .then(res => 
            dispatch({
                type: DELETE_USER,
                payload: res.data
            })
        )
        .catch(err =>
            dispatch({
                type: GET_ERRORS,
                payload: err.response.data
            })    
        );
    }
};

export const registerUser = (user, callback) => dispatch => {
    axios.post('/api/users', user)
        .then(res => callback())
        .catch(err => 
            dispatch({
                type: GET_ERRORS,
                payload: err.response.data
            })
        );
};

export const approveUser = userId => dispatch => {
    axios.post('/api/users/approve/' + userId)
    .then(res => 
        dispatch({
            type: UPDATE_USER,
            payload: res.data
        })
    )
};

export const forgotPasswordUser = (email, callback) => dispatch => {
    axios.post('/api/users/forgotpassword/' + email)
        .then(res => callback())
        .catch(err => 
            dispatch({
                type: GET_ERRORS,
                payload: err.response.data
            })
        );
};

export const clearUsers = () => {
    return {
        type: CLEAR_USERS
    };
};