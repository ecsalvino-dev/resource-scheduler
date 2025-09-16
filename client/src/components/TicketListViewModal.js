import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import TextFieldGroup from './common/TextFieldGroup';
import TextAreaFieldGroup from './common/TextAreaFieldGroup';
import SelectListGroup from './common/SelectListGroup';
import AttachmentList from './AttachmentList';
import CommentList from './CommentList';
import Spinner from './common/Spinner';
import { getTicket, updateTicket, deleteTicket, deleteComment } from '../actions/ticketActions';

class TicketListViewModal extends Component {
    constructor() {
        super();
        this.state = {
            project: '',
            subject: '',
            body: '',
            assignee: '',
            timeAllocation: '',
            status: '',
            priority: '',
            effort: '',
            attachments: '',
            comments: '',
            author: '',
            loadingTicket: false,
            editTicket: false
        };

        this.onChange = this.onChange.bind(this);
        this.editTicketToggle = this.editTicketToggle.bind(this);
        this.saveTicketData = this.saveTicketData.bind(this);
        this.setTicketData = this.setTicketData.bind(this);
        this.deleteTicket = this.deleteTicket.bind(this);
        this.loadingTicket = this.loadingTicket.bind(this);
    }

    componentDidUpdate(prevProps, prevState) {
        const { ticketId } = this.props;
        if (ticketId !== prevProps.ticketId) {
            this.loadingTicket();
            this.props.getTicket(ticketId, this.setTicketData);
        }
    }

    onChange(e) {
        this.setState({[e.target.name]: e.target.value});
    }

    editTicketToggle() {
        if (this.state.editTicket === false) {
            this.setState({
                editTicket: true
            });
        } else {
            this.setState({
                editTicket: false
            });
        }
    }

    saveTicketData() {
        const ticket = {
            project: this.state.project,
            subject: this.state.subject,
            body: this.state.body,
            assignee: this.state.assignee._id,
            timeAllocation: this.state.timeAllocation,
            status: this.state.status,
            priority: this.state.priority,
            effort: this.state.effort,
            attachments: this.state.attachments,
            comments: this.state.comments
        };
        this.props.updateTicket(this.props.ticket._id, ticket, this.editTicketToggle);
    }

    setTicketData() {
        const { ticket } = this.props;
        this.setState({
            project: ticket.project,
            subject: ticket.subject,
            body: ticket.body,
            assignee: ticket.assignee,
            timeAllocation: ticket.timeAllocation,
            status: ticket.status,
            priority: ticket.priority,
            effort: ticket.effort,
            attachments: ticket.attachments,
            comments: ticket.comments,
            author: ticket.author,
            loadingTicket: false
        });
    }

    deleteTicket() {
        this.props.deleteTicket(this.props.ticket._id, this.props.closeModal);
    }

    loadingTicket() {
        this.setState({
            ...this.state,
            loadingTicket: true
        });
    }

    render() {
        const { user, ticket, ticketId, visible, closeModal, errors } = this.props;
        const attachments = ticket ? ticket.attachments : null;
        const comments = ticket ? ticket.comments : null;
        const displayToggle = visible ? "modal d-block" : "modal d-none";

        let ticketView = <Spinner />;

        if ( this.state.loadingTicket !== true ) {
            let assignees = [
                { label: 'Select assignee', value: 0 }
            ];
            if (this.props.users.users) {
                const developers = this.props.users.users.map(user => {
                    if (user.role === 'developer') {
                        return {
                            label: `${user.firstName} ${user.lastName}`,
                            value: `${user._id}`
                        }
                    } else {
                        return undefined;
                    }
                }).filter(user => user);
                assignees = [...assignees, ...developers];
            }
            const ticketStatus = [
                { label: 'Backlog', value: 'backlog' },
                { label: 'In Progress', value: 'in-progress' },
                { label: 'Testing', value: 'testing' },
                { label: 'Completed', value: 'completed' }
            ];
            const lowMidHigh = [
                { label: 'Low', value: 'low' },
                { label: 'Medium', value: 'medium' },
                { label: 'High', value: 'high' }
            ];

            if (this.state.editTicket === false) {
                ticketView = <div>
                    <h4 className="text-center mb-3">
                        <span className="h3">{this.state.subject}</span>
                        <span className="close-modal float-right" onClick={closeModal}>&times;</span>
                    </h4>
                    <div className="ticketInfo">
                        <table className="table table-sm table-borderless">
                            <tbody>
                                <tr>
                                    <th>PROJECT</th>
                                    <td>{this.state.project}</td>
                                </tr>
                                <tr>
                                    <th>SUBJECT</th>
                                    <td>{this.state.subject}</td>
                                </tr>
                                <tr>
                                    <th>BODY</th>
                                    <td>{this.state.body}</td>
                                </tr>
                                <tr>
                                    <th>ASSIGNEE</th>
                                    <td>{this.state.assignee.firstName} {this.state.assignee.lastName}</td>
                                </tr>
                                <tr>
                                    <th>TIME ALLOCATION</th>
                                    <td>{this.state.timeAllocation}</td>
                                </tr>
                                <tr>
                                    <th>STATUS</th>
                                    <td>{this.state.status}</td>
                                </tr>
                                <tr>
                                    <th>PRIORITY</th>
                                    <td>{this.state.priority}</td>
                                </tr>
                                <tr>
                                    <th>EFFORT</th>
                                    <td>{this.state.effort}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    { user.role === 'administrator' || (user.role === 'manager' && user.id === this.state.author) ? 
                        <div>
                            <button className="btn btn-secondary btn-md" onClick={this.editTicketToggle}>Edit</button>
                            <button className="btn btn-danger btn-md float-right" onClick={this.deleteTicket}>Delete</button>
                        </div>
                    : '' }
                    { user.role === 'developer' ?
                         <button className="btn btn-secondary btn-md" onClick={this.editTicketToggle}>Edit</button>
                    : ' '}
                    <AttachmentList ticketId={ticketId} attachments={attachments} />
                    <CommentList ticketId={ticketId} comments={comments} ticket={ticket} deleteComment={this.props.deleteComment} user={user} />
                </div>;
            } else {
                ticketView = <div>
                    <div className="text-center mb-4 font-weight-bold h3">EDIT TICKET</div>
                    { user.role === 'administrator' || user.role === 'manager' ? (
                        <div>
                            <TextFieldGroup 
                                placeholder="Project"
                                name="project"
                                value={this.state.project}
                                onChange={this.onChange}
                                error={errors.project}
                            />
                            <TextFieldGroup 
                                placeholder="Subject"
                                name="subject"
                                value={this.state.subject}
                                onChange={this.onChange}
                                error={errors.subject}
                            />
                            <TextAreaFieldGroup 
                                placeholder="Body"
                                name="body"
                                value={this.state.body}
                                onChange={this.onChange}
                                error={errors.body}
                            />
                            <SelectListGroup 
                                placeholder="Assignee"
                                name="assignee"
                                value={this.state.assignee._id}
                                onChange={this.onChange}
                                options={assignees}
                                error={errors.assignee}
                            />
                            <TextFieldGroup 
                                placeholder="Time Allocation"
                                name="timeAllocation"
                                value={this.state.timeAllocation}
                                onChange={this.onChange}
                                error={errors.timeAllocation}
                            />
                            <SelectListGroup 
                                placeholder="Status"
                                name="status"
                                value={this.state.status}
                                onChange={this.onChange}
                                options={ticketStatus}
                                error={errors.status}
                            />
                            <SelectListGroup 
                                placeholder="Priority"
                                name="priority"
                                value={this.state.priority}
                                onChange={this.onChange}
                                options={lowMidHigh}
                                error={errors.priority}
                            />
                            <button className="btn btn-success btn-md" onClick={this.saveTicketData}>Update</button>
                            <button className="btn btn-danger btn-md float-right" onClick={this.editTicketToggle}>Cancel</button>
                        </div>
                    ) : <div>
                        <SelectListGroup 
                            placeholder="Status"
                            name="status"
                            value={this.state.status}
                            onChange={this.onChange}
                            options={ticketStatus}
                            error={errors.status}
                        />
                        <SelectListGroup 
                            placeholder="Effort"
                            name="effort"
                            value={this.state.effort}
                            onChange={this.onChange}
                            options={lowMidHigh}
                            error={errors.effort}
                        />
                        <button className="btn btn-success btn-md" onClick={this.saveTicketData}>Update</button>
                        <button className="btn btn-danger btn-md float-right" onClick={this.editTicketToggle}>Cancel</button>
                    </div> }
                </div>;
            }
        }

        return (
            <div className={displayToggle}>
                <section className="modal-main">
                    {ticketView}
                </section>
            </div>
        );
    }
}

TicketListViewModal.propTypes = {
    getTicket: PropTypes.func.isRequired,
    updateTicket: PropTypes.func.isRequired,
    deleteTicket: PropTypes.func.isRequired,
    deleteComment: PropTypes.func.isRequired,
    ticket: PropTypes.object.isRequired,
    users: PropTypes.object.isRequired,
    errors: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
    ticket: state.tickets.ticket,
    users: state.users,
    errors: state.errors
});

export default connect(mapStateToProps, { getTicket, updateTicket, deleteTicket, deleteComment })(TicketListViewModal);