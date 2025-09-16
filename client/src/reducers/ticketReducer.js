import { GET_TICKET, CLEAR_TICKET, GET_TICKETS, CLEAR_TICKETS, CREATE_TICKET, UPDATE_TICKET, UPDATE_TICKET_COMMIT, UPDATE_TICKET_REVERT, DELETE_TICKET, DELETE_TICKET_COMMIT, DELETE_TICKET_REVERT, DOWNLOAD_FILE } from '../actions/types';

const fileSaver = require('file-saver');

const initailState = {
    tickets: null,
    ticket: null,
};

export default function(state = initailState, action) {
    switch(action.type) {
        case GET_TICKET:
            return {
                ...state,
                ticket: action.payload
            };
        case CLEAR_TICKET:
            return {
                ...state,
                ticket: null
            };
        case GET_TICKETS:
            return {
                ...state,
                tickets: action.payload
            };
        case CREATE_TICKET:
            const tickets = state.tickets;
            tickets.unshift(action.payload);
            return {
                ...state,
                tickets: tickets
            };
        case UPDATE_TICKET:                                                                                                                      
            return {
                ...state,
                tickets: state.tickets.map(ticket => ticket._id === action.ticketId ? {
                    ...ticket,
                    syncing: 'syncing update'
                } : ticket)
            };
        case UPDATE_TICKET_COMMIT:
            return {
                ...state,
                tickets: state.tickets.map(ticket => ticket._id === action.payload._id ? action.payload : ticket)
            };
        case UPDATE_TICKET_REVERT:
            return {
                ...state,
                tickets: state.tickets.map(ticket => ticket._id === action.ticketId ? {
                    ...ticket,
                    syncing: 'syncing update failed'
                } : ticket)
            };
        case DELETE_TICKET:
            return {
                ...state,
                tickets: state.tickets.map(ticket => ticket._id === action.ticketId ? {
                    ...ticket,
                    syncing: 'syncing delete'
                } : ticket)
            };
        case DELETE_TICKET_COMMIT:
            return {
                ...state,
                tickets: state.tickets.filter(ticket => ticket._id !== action.payload._id)
            };
        case DELETE_TICKET_REVERT:
            return {
                ...state,
                tickets: state.tickets.map(ticket => ticket._id === action.ticketId ? {
                    ...ticket,
                    syncing: 'syncing delete failed'
                } : ticket)
            };
        case CLEAR_TICKETS:
            return {
                ...state,
                tickets: null
            };
        case DOWNLOAD_FILE:
            const filename = action.payload.headers["content-disposition"].split("filename=")[1].slice(1, -1);
            const file = action.payload.data;
            fileSaver.saveAs(new Blob([file], {type: "application/octet-stream"}), filename);
            return state;
        default:
            return state;
    }
};
