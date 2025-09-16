import axios from 'axios';
import validateTicketInput from '../validation/tickets';

import { GET_TICKET, CLEAR_TICKET, GET_TICKETS, CLEAR_TICKETS, CREATE_TICKET, UPDATE_TICKET, DELETE_TICKET, GET_ERRORS, DOWNLOAD_FILE } from './types';

export const getTicket = (ticketId, callback) => dispatch => {
    axios.get(`/api/tickets/${ticketId}`)
        .then(res => {
            dispatch({
                type: GET_TICKET,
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

export const getTickets = () => dispatch => {
    axios.get('/api/tickets')
        .then(res =>
            dispatch({
                type: GET_TICKETS,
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

export const getTicketsByAssignee = userId => dispatch => {
    axios.get(`/api/tickets/assignee/${userId}`)
        .then(res =>
            dispatch({
                type: GET_TICKETS,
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

export const createTicket = (ticket, callback) => dispatch => {
    axios.post('/api/tickets', ticket)
        .then(res => {
            dispatch({
                type: CREATE_TICKET,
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

export const updateTicket = (ticketId, ticket, callback) => dispatch => {
    const { errors, isValid } = validateTicketInput(ticket);

    if (!isValid) {
        dispatch({
            type: GET_ERRORS,
            payload: errors
        });
    } else {
        dispatch({
            type: UPDATE_TICKET,
            ticketId: ticketId,
            ticket: ticket
        });
        callback();
    }
};

export const deleteTicket = (ticketId, callback) => dispatch => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
        dispatch({
            type: DELETE_TICKET,
            ticketId: ticketId
        });
        callback();
    }
};

export const addAttachment = (ticketId, attachment) => dispatch => {
    axios.post(`/api/tickets/attachment/${ticketId}`, attachment)
        .then(res => 
            dispatch({
                type: GET_TICKET,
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

export const getAttachment = (ticketId, fileName) => dispatch => {
    axios.get(`/api/tickets/attachment/${ticketId}/${fileName}`, {responseType: 'blob'})
        .then(res => 
            dispatch({
                type: DOWNLOAD_FILE,
                payload: res
            })
        )
        .catch(err =>
            dispatch({
                type: GET_ERRORS,
                payload: err.response.data
            })
        );
};

export const addComment = (ticketId, comment) => dispatch => {
    axios.post(`/api/tickets/comment/${ticketId}`, comment)
        .then(res =>
            dispatch({
                type: GET_TICKET,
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

export const deleteComment = (ticketId, ticket, commentId) => dispatch => {
    if (window.confirm('Are you sure you want to delete your comment?')) {
        ticket.comments.map(comment => comment._id === commentId ? comment.comment = 'DELETED_BY_AUTHOR' : comment);
        dispatch({
            type: UPDATE_TICKET,
            ticketId: ticketId,
            ticket: ticket
        });
    }
};

export const clearTicket = () => {
    return {
        type: CLEAR_TICKET
    };
};

export const clearTickets = () => {
    return {
        type: CLEAR_TICKETS
    };
};