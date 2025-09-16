import { combineReducers } from 'redux';
import authReducer from './authReducer';
import errorReducer from './errorReducer';
import ticketReducer from './ticketReducer';
import userReducer from './userReducer';
import optimist from 'redux-optimist';

export default optimist(combineReducers({
    auth: authReducer,
    errors: errorReducer,
    tickets: ticketReducer,
    users: userReducer
}));