import { GET_USERS, CLEAR_USERS, CREATE_USER, UPDATE_USER, DELETE_USER } from '../actions/types';

const initailState = {
    users: null
};

export default function(state = initailState, action) {
    switch(action.type) {
        case GET_USERS:
            return {
                ...state,
                users: action.payload
            };
        case CREATE_USER:
            const users = state.users;
            users.unshift(action.payload);
            return {
                ...state,
                users: users
            };
        case UPDATE_USER:
            return {
                ...state,
                users: state.users.map(user => user._id === action.payload._id ? action.payload : user)
            };
        case DELETE_USER:
            return {
                ...state,
                users: state.users.filter(user => user._id !== action.payload._id)
            };
        case CLEAR_USERS:
            return {
                ...state,
                users: null
            };
        default:
            return state;
    }
};