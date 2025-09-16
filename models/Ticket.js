const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TicketSchema = new Schema({
    project: {
        type: String, 
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    body: {
        type: String,
        required: true
    },
    author: {
        type: Schema.Types.ObjectId,
        ref: 'users',
        required: true
    },
    assignee: {
        type: Schema.Types.ObjectId,
        ref: 'users',
        required: true
    },
    timeAllocation: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true
    },
    priority: {
        type: String,
        required: true
    },
    effort: {
        type: String,
        required: true
    },
    dateCreated: {
        type: Date,
        default: Date.now
    },
    deleted: {
        type: Boolean,
        default: false
    },
    comments: [{
        comment: {
            type: String,
            required: true
        },
        author: {
            type: Schema.Types.ObjectId,
            ref: 'users'
        },
        dateCreated: {
            type: Date,
            default: Date.now
        }
    }],
    attachments: [{
        filename: {
            type: String,
            required: true
        },
        filepath: {
            type: String,
            required: true
        },
        author: {
            type: Schema.Types.ObjectId,
            ref: 'users'
        },
        dateCreated: {
            type: Date,
            default: Date.now
        }
    }]
});

const Ticket = mongoose.model('tickets', TicketSchema);

module.exports = Ticket;