import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import TextFieldGroup from './common/TextFieldGroup';
import TextAreaFieldGroup from './common/TextAreaFieldGroup';
import SelectListGroup from './common/SelectListGroup';
import { createTicket, updateTicket } from '../actions/ticketActions';

class TicketListModal extends Component {
    constructor() {
        super();
        this.state = {
            project: '',
            subject: '',
            body: '',
            assignee: '',
            timeAllocated: ''
        };

        this.onChange = this.onChange.bind(this);
        this.setTicketData = this.setTicketData.bind(this);
        this.saveTicketData = this.saveTicketData.bind(this);
        this.clearTicketData = this.clearTicketData.bind(this);
    }

    componentDidUpdate(prevProps, prevState) {
        const { ticket, mode } = this.props;
        if (ticket !== prevProps.ticket) {
            if (mode === 2) {
                this.setTicketData();
            } else {
                this.clearTicketData();
            }
        }
    }

    onChange(e) {
        this.setState({[e.target.name]: e.target.value});
    }

    saveTicketData() {
        const { mode, closeModal } = this.props;
        const ticket = {
            project: this.state.project,
            subject: this.state.subject,
            body: this.state.body,
            assignee: this.state.assignee,
            timeAllocated: this.state.timeAllocated
        };

        if (mode === 1) {
            this.props.createTicket(ticket, closeModal);
        } else if (mode === 2) {
            this.props.updateTicket(this.props.ticket._id, ticket, closeModal);
        }
    }

    setTicketData() {
        const { ticket } = this.props;
        this.setState({
            project: ticket.project,
            subject: ticket.subject,
            body: ticket.body,
            assignee: ticket.assignee._id,
            timeAllocated: ticket.timeAllocated
        });
    }

    clearTicketData() {
        this.setState({
            project: '',
            subject: '',
            body: '',
            assignee: '',
            timeAllocated: ''
        });
    }

    render() {
        const { visible, mode, closeModal, errors } = this.props;
        const displayToggle = visible ? "modal d-block" : "modal d-none";
        const title = mode === 1 ? 'NEW TICKET' : 'EDIT TICKET';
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

        return (
            <div className={displayToggle}>
                <section className="modal-main">
                    <h4 className="text-center mb-3">
                        {title}
                    </h4>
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
                            value={this.state.assignee}
                            onChange={this.onChange}
                            options={assignees}
                            error={errors.assignee}
                        />
                        <TextFieldGroup 
                            placeholder="Time Allocated"
                            name="timeAllocated"
                            value={this.state.timeAllocated}
                            onChange={this.onChange}
                            error={errors.timeAllocated}
                        />
                        <button className="btn btn-success btn-md" onClick={this.saveTicketData}>Submit</button>
                        <button className="btn btn-secondary btn-md float-right" onClick={closeModal}>Cancel</button>
                    </div>
                </section>
            </div>
        );
    }
}

TicketListModal.propTypes = {
    createTicket: PropTypes.func.isRequired,
    updateTicket: PropTypes.func.isRequired,
    users: PropTypes.object.isRequired,
    errors: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
    users: state.users,
    errors: state.errors
});

export default connect(mapStateToProps, { createTicket, updateTicket })(TicketListModal);