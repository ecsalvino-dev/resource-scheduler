import axios from 'axios';
import axiosRetry from 'axios-retry';
import { BEGIN, COMMIT, REVERT } from 'redux-optimist';
import { UPDATE_TICKET, UPDATE_TICKET_COMMIT, UPDATE_TICKET_REVERT } from '../actions/types';

axiosRetry(axios, {retries: 20, retryDelay: retryCount => {return retryCount * 1000}});

let nextTransactionID = 0;
export default function(store) {
    return next => action => {
        const ticketId = action.ticketId;
        const ticket = action.ticket;
        if (action.type !== UPDATE_TICKET) {
            return next(action);
        }
        let transactionID = nextTransactionID++;
        next({
            type: UPDATE_TICKET,
            ticketId: ticketId,
            ticket: ticket,
            optimist: {type: BEGIN, id: transactionID}
        });
        axios.put(`/api/tickets/${ticketId}`, ticket)
            .then(res => 
                next({
                    type: UPDATE_TICKET_COMMIT,
                    payload: res.data,
                    optimist: {type: COMMIT, id: transactionID}
                })
            )
            .catch(err =>
                next({
                    type: UPDATE_TICKET_REVERT,
                    ticketId: ticketId,
                    optimist: {type: REVERT, id: transactionID}
                })
            );
    }
};
