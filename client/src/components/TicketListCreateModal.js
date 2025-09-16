import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import TextFieldGroup from './common/TextFieldGroup';
import TextAreaFieldGroup from './common/TextAreaFieldGroup';
import SelectListGroup from './common/SelectListGroup';
import { createTicket } from '../actions/ticketActions';

class TicketListCreateModal extends Component {
    constructor() {
        super();
        this.state = {
            project: '',
            subject: '',
            body: '',
            assignee: '',
            timeAllocation: '',
            status: 'backlog',
            priority: 'low',
            effort: 'low'
        };

        this.onChange = this.onChange.bind(this);
        this.saveTicketData = this.saveTicketData.bind(this);
    }

    onChange(e) {
        this.setState({[e.target.name]: e.target.value});
    }

    saveTicketData() {
        const { closeModal } = this.props;
        const ticket = {
            project: this.state.project,
            subject: this.state.subject,
            body: this.state.body,
            assignee: this.state.assignee,
            timeAllocation: this.state.timeAllocation,
            status: this.state.status,
            priority: this.state.priority,
            effort: this.state.effort
        };
        console.log(ticket);
        this.props.createTicket(ticket, closeModal);
    }

    render() {
        const { visible, closeModal, errors } = this.props;
        const displayToggle = visible ? "modal d-block" : "modal d-none";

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

        return (
            <div className={displayToggle}>
                <section className="modal-main">
                    <div className="text-center mb-4 font-weight-bold h3">NEW TICKET</div>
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
                    <SelectListGroup 
                        placeholder="Effort"
                        name="effort"
                        value={this.state.effort}
                        onChange={this.onChange}
                        options={lowMidHigh}
                        error={errors.effort}
                    />
                    <button className="btn btn-success btn-md" onClick={this.saveTicketData}>Create</button>
                    <button className="btn btn-danger btn-md float-right" onClick={closeModal}>Cancel</button>
                </section>
            </div>
        );
    }
}

TicketListCreateModal.propTypes = {
    createTicket: PropTypes.func.isRequired,
    ticket: PropTypes.object.isRequired,
    users: PropTypes.object.isRequired,
    errors: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
    ticket: state.tickets.ticket,
    users: state.users,
    errors: state.errors
});

export default connect(mapStateToProps, { createTicket })(TicketListCreateModal);