import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import Spinner from './common/Spinner';
import TicketListItem from './TicketListItem';
import SelectListGroup from './common/SelectListGroup';
import { getTickets, getTicketsByAssignee, deleteTicket } from '../actions/ticketActions';
import { getUsers } from '../actions/userActions';
import { clearErrors } from '../actions/errorActions';
import TicketListCreateModal from './TicketListCreateModal';
import TicketListViewModal from './TicketListViewModal';

class TicketList extends Component {
    constructor() {
        super();
        this.state = {
            modalTicket: '',
            createModalVisible: false,
            viewModalVisible: false,
            filterVisible: false,
            filterProject: '',
            filterDeveloper: '',
            filterPriority: '',
            totalTime: 0
        };

        this.onChange = this.onChange.bind(this);
        this.newTicket = this.newTicket.bind(this);
        this.viewTicket = this.viewTicket.bind(this);
        this.deleteTicket = this.deleteTicket.bind(this);
        this.toggleFilter = this.toggleFilter.bind(this);
        this.getTotalTime = this.getTotalTime.bind(this);
        this.closeModal = this.closeModal.bind(this);
    }

    componentDidMount() {
        const { user } = this.props.auth;
        const isDeveloper = user.role === 'developer' ? true : false;
        
        isDeveloper ? this.props.getTicketsByAssignee(user.id) : this.props.getTickets();
        this.props.getUsers();
    }

    componentDidUpdate(prevProps, prevState) {
        if ((this.state.filterDeveloper !== prevState.filterDeveloper) || (this.state.filterProject !== prevState.filterProject) || (this.state.filterPriority !== prevState.filterPriority)) {
            this.getTotalTime();
        }
    }

    onChange(e) {
        this.setState({[e.target.name]: e.target.value});
    }

    newTicket() {
        this.setState({
            createModalVisible: true
        });
    }

    viewTicket(ticketId) {
        this.setState({
            modalTicket: ticketId,
            viewModalVisible: true
        });
    }

    deleteTicket(ticketId) {
        this.props.deleteTicket(ticketId);
    }

    toggleFilter() {
        this.getTotalTime();
        this.setState({'filterVisible': !this.state.filterVisible});
    }

    getTotalTime() {
        const { tickets } = this.props.tickets;
        let totalTime = 0;

        tickets.filter(ticket => this.state.filterProject ? ticket.project === this.state.filterProject : ticket)
            .filter(ticket => this.state.filterDeveloper ? ticket.assignee._id === this.state.filterDeveloper : ticket)
            .filter(ticket => this.state.filterPriority ? ticket.priority === this.state.filterPriority : ticket)
            .forEach(ticket => totalTime = Number(totalTime) + Number(ticket.timeAllocation));

        this.setState({'totalTime': totalTime});
    }

    closeModal() {
        this.setState({
            createModalVisible: false,
            viewModalVisible: false
        });
        this.props.clearErrors();
    }

    render() {
        const { user } = this.props.auth;
        const { users } = this.props.users;
        const { tickets } = this.props.tickets;
        const isDeveloper = user.role === 'developer' ? true : false;
        const filterToggle = this.state.filterVisible ? "d-block" : "d-none";

        let projects = [{
            'label': 'All projects',
            'value': ''
        }];
        let projectFilter = '';
        let developers = [{
            'label': 'All developers',
            'value': ''
        }]
        let developerFilter = '';
        const priorities = [
            {'label': 'All priorities', 'value': ''},
            {'label': 'Low', 'value': 'low'},
            {'label': 'Medium', 'value': 'medium'},
            {'label': 'High', 'value': 'high'}
        ];
        const priorityFilter =  <SelectListGroup 
            placeholder="Priority"
            name="filterPriority"
            value={this.state.filterPriority}
            onChange={this.onChange}
            options={priorities}
        />

        if (tickets) {
            let projList = tickets.map(ticket => {
                return ticket.project;
            })
            projList = projList.filter(function(proj, index) {
                return projList.indexOf(proj) === index;
            });

            projects = projects.concat(projList.map(proj => {
                return {
                    'label': proj,
                    'value': proj
                };
            }));

            projectFilter = (
                <SelectListGroup 
                    placeholder="Project"
                    name="filterProject"
                    value={this.state.filterProject}
                    onChange={this.onChange}
                    options={projects}
                />
            );
        }

        if (users) {
            developers = developers.concat(users.filter(user => user.role === 'developer').map(user => {
                return {
                    'label': `${user.firstName} ${user.lastName}`,
                    'value': user._id
                };
            }));
            developerFilter = (
                <SelectListGroup 
                    placeholder="Developer"
                    name="filterDeveloper"
                    value={this.state.filterDeveloper}
                    onChange={this.onChange}
                    options={developers}
                />
            );
        }

        const createTicketButton = (
            <button className="btn btn-primary btn-md mb-2 mr-2" onClick={this.newTicket}>
                New Ticket
            </button>
        );
        const filterButton = (
            <button className="btn btn-secondary btn-md mb-2" onClick={this.toggleFilter}>
                Filter
            </button>
        );
        const ticketFilter = (
            <div className={filterToggle}>
            <div className="card card-body bg-light mb-2">
                <div className="font-weight-bold mb-2">FILTER</div>
                { projectFilter }
                { developerFilter }
                { priorityFilter }
                <div className="mb-2">
                    <span className="font-weight-bold">TOTAL TIME BOOKED : </span>
                    <span>{this.state.totalTime}</span>
                </div>
            </div>
            </div>
        );
        
        let ticketList;
        let backlogList;
        let inProgressList;
        let testingList;
        let completedList;
        if (tickets === null) {
            ticketList = <Spinner />;
        } else {
            const ticketArray = tickets
            .filter(ticket => this.state.filterProject ? ticket.project === this.state.filterProject : ticket)
            .filter(ticket => this.state.filterDeveloper ? ticket.assignee._id === this.state.filterDeveloper : ticket)
            .filter(ticket => this.state.filterPriority ? ticket.priority === this.state.filterPriority : ticket)
            .map(ticket => {
                const priority = ticket.priority;
                if (priority === 'low') ticket.priority = 0;
                else if (priority === 'medium') ticket.priority = 1;
                else if (priority === 'high') ticket.priority = 2;
                return ticket;
            }).sort(
                function(a,b) {
                    return new Date(b.priority) - new Date(a.priority);
                }
            ).map(ticket => {
                const priority = ticket.priority;
                if (priority === 0) ticket.priority = 'low';
                else if (priority === 1) ticket.priority = 'medium';
                else if (priority === 2) ticket.priority = 'high';
                return ticket;
            });
            
            if (ticketArray.length > 0) {
                backlogList = ticketArray.filter(ticket => ticket.status === 'backlog').map(ticket => (
                    <TicketListItem key={ticket._id} ticketId={ticket._id} ticket={ticket} viewTicket={this.viewTicket} deleteTicket={this.deleteTicket}/>
                ));
                inProgressList = ticketArray.filter(ticket => ticket.status === 'in-progress').map(ticket => (
                    <TicketListItem key={ticket._id} ticketId={ticket._id} ticket={ticket} viewTicket={this.viewTicket} deleteTicket={this.deleteTicket}/>
                ));
                testingList = ticketArray.filter(ticket => ticket.status === 'testing').map(ticket => (
                    <TicketListItem key={ticket._id} ticketId={ticket._id} ticket={ticket} viewTicket={this.viewTicket} deleteTicket={this.deleteTicket}/>
                ));
                completedList = ticketArray.filter(ticket => ticket.status === 'completed').map(ticket => (
                    <TicketListItem key={ticket._id} ticketId={ticket._id} ticket={ticket} viewTicket={this.viewTicket} deleteTicket={this.deleteTicket}/>
                ));
                ticketList = <div className="row">
                    <div className="col-12 col-md-3 mb-2">
                        <div className="priority-column">
                            <div className="priority-header">BACKLOG</div>
                            {backlogList}
                        </div>
                    </div>
                    <div className="col-12 col-md-3 mb-2">
                        <div className="priority-column">
                            <div className="priority-header">IN PROGRESS</div>
                            {inProgressList}
                        </div>
                    </div>
                    <div className="col-12 col-md-3 mb-2">
                        <div className="priority-column">
                            <div className="priority-header">TESTING</div>
                            {testingList}
                        </div>
                    </div>
                    <div className="col-12 col-md-3 mb-2">
                        <div className="priority-column">
                            <div className="priority-header">COMPLETED</div>
                            {completedList}
                        </div>
                    </div>
                </div>;
            } else {
                ticketList = <h5 className="text-center mt-4 mb-5">No tickets found</h5>;
            }
        }

        return (
            <div className="tickets container">
                <h2 className="text-center">
                    TICKETS
                </h2>
                <TicketListViewModal visible={this.state.viewModalVisible} ticketId={this.state.modalTicket} user={user} closeModal={this.closeModal} />
                <TicketListCreateModal visible={this.state.createModalVisible} closeModal={this.closeModal} />
                { navigator.onLine && !isDeveloper ? createTicketButton : '' }
                { filterButton }
                { users && tickets ? ticketFilter : '' }
                { ticketList }
            </div>
        );
    }
}

TicketList.propTypes = {
    getTickets: PropTypes.func.isRequired,
    getTicketsByAssignee: PropTypes.func.isRequired,
    deleteTicket: PropTypes.func.isRequired,
    getUsers: PropTypes.func.isRequired,
    auth: PropTypes.object.isRequired,
    tickets: PropTypes.object.isRequired,
    users: PropTypes.object.isRequired,
    clearErrors: PropTypes.func.isRequired
};

const mapStateToProps = state => ({
    auth: state.auth,
    tickets: state.tickets,
    users: state.users
});

export default connect(mapStateToProps, { getTickets, getTicketsByAssignee, deleteTicket, getUsers, clearErrors })(TicketList);