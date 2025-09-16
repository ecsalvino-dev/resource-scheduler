import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import Graph from './common/Graph';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

class Report extends Component {
    constructor() {
        super();

        const date =  new Date();
        const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
        const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59);

        this.state = {
            startDate: firstDay,
            endDate: lastDay,
            priorityStats: [],
            developerStats: [],
            effortStats: []
        };

        this.calcDeveloperStatistics = this.calcDeveloperStatistics.bind(this);
        this.calcPriorityStatistics = this.calcPriorityStatistics.bind(this);
        this.calcEffortStatistics = this.calcEffortStatistics.bind(this);
    }

    componentDidMount() {
        this.calcDeveloperStatistics();
        this.calcPriorityStatistics();
        this.calcEffortStatistics();
    }

    componentDidUpdate(prevProps, prevState) {
        if (this.state.startDate !== prevState.startDate || this.state.endDate !== prevState.endDate) {
            this.calcDeveloperStatistics();
            this.calcPriorityStatistics();
            this.calcEffortStatistics();
        }
    }

    setStartDate(date) {
        this.setState({
            startDate: date
        });
    }

    setEndDate(date) {
        this.setState({
            endDate: date
        });
    }

    calcDeveloperStatistics() {
        const startDate = new Date(this.state.startDate);
        const endDate = new Date(this.state.endDate);
        const tickets = this.props.tickets.tickets.filter(ticket => new Date(ticket.dateCreated) > startDate && new Date(ticket.dateCreated) < endDate);
        let timeAllocation = {};
        let devStats = [];

        tickets.forEach(ticket => {
            const assignee = ticket.assignee.username;
            if (!timeAllocation[assignee]) {
                timeAllocation[assignee] = 0;
            }
            timeAllocation[assignee] = timeAllocation[assignee] + Number(ticket.timeAllocation);
        });

        for (const [key, value] of Object.entries(timeAllocation)) {
            devStats.push({
                dataLabel: key,
                dataValue: value
            });
        }

        this.setState({
            developerStats: devStats
        });
    }

    calcPriorityStatistics() {
        const startDate = new Date(this.state.startDate);
        const endDate = new Date(this.state.endDate);
        const tickets = this.props.tickets.tickets.filter(ticket => new Date(ticket.dateCreated) > startDate && new Date(ticket.dateCreated) < endDate);
        let high = 0;
        let medium = 0;
        let low = 0;

        tickets.forEach(ticket => {
            if (ticket.priority === 'high') high++;
            else if (ticket.priority === 'medium') medium++;
            else if (ticket.priority === 'low') low++;
        });

        this.setState({
            priorityStats: [
                {
                    dataLabel: 'high',
                    dataValue: high
                },
                {
                    dataLabel: 'medium',
                    dataValue: medium
                },
                {
                    dataLabel: 'low',
                    dataValue: low
                }
            ]
        });
    }

    calcEffortStatistics() {
        const startDate = new Date(this.state.startDate);
        const endDate = new Date(this.state.endDate);
        const tickets = this.props.tickets.tickets.filter(ticket => new Date(ticket.dateCreated) > startDate && new Date(ticket.dateCreated) < endDate);
        let high = 0;
        let medium = 0;
        let low = 0;

        tickets.forEach(ticket => {
            if (ticket.effort === 'high') high++;
            else if (ticket.effort === 'medium') medium++;
            else if (ticket.effort === 'low') low++;
        });

        this.setState({
            effortStats: [
                {
                    dataLabel: 'high',
                    dataValue: high
                },
                {
                    dataLabel: 'medium',
                    dataValue: medium
                },
                {
                    dataLabel: 'low',
                    dataValue: low
                }
            ]
        });
    }

    render() {
        return (
            <div className="container">
                <h2 className="text-center">REPORTS</h2>
                <div className="row">
                    <div className="col-12">
                        <div className="from-to">From</div>
                        <DatePicker selected={this.state.startDate} onChange={date => this.setStartDate(date)}/>
                    </div>
                    <div className="col-12">
                        <div className="from-to">To</div>
                        <DatePicker selected={this.state.endDate} onChange={date => this.setEndDate(date)}/>
                    </div>
                </div>
                <Graph
                    data={this.state.developerStats}
                    graphTitle="Time Allocation per Developer"
                />
                <Graph 
                    data={this.state.priorityStats} 
                    graphTitle="Number of Tickets by Priority"
                />
                <Graph
                    data={this.state.effortStats}
                    graphTitle="Number of Tickets by Effort"
                />
            </div>
        );
    }
}

Report.propTypes = {
    tickets: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
    tickets: state.tickets
});

export default connect(mapStateToProps, {})(Report);