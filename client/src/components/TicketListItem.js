import React, { Component } from 'react';
import classnames from 'classnames';

class TicketListItem extends Component {
    viewTicketListItem() {
        this.props.viewTicket(this.props.ticket._id);
    }

    deleteTicketListItem() {
        this.props.deleteTicket(this.props.ticket._id);
    }

    render() {
        const { ticket } = this.props;
        const dateCreated = new Date(ticket.dateCreated);
        const month = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sept','Oct','Nov','Dec'];
        const syncingInfo = (
            <div className="row">
                <div className="col-12 font-weight-bold text-danger text-uppercase">{ticket.syncing ? ticket.syncing : ''}</div>
            </div>
        );

        return (
            <div 
                className={classnames('ticket card card-body mb-2', ticket.priority + '-priority')}
                onClick={this.viewTicketListItem.bind(this)}
            >
                <div className="row">
                    <div className="col-12">
                        {ticket.syncing ? syncingInfo : ''}
                    </div>
                </div>
                <div className="row">
                    <div className="col-3">
                        <div className="date-created">
                            <div className="date">
                                {dateCreated.getDate()}
                            </div>
                            <div className="month">
                                {month[dateCreated.getMonth()]}
                            </div>
                        </div>
                    </div>
                    <div className="col-9">
                        <div className="project">
                            {ticket.project}
                        </div>
                        <div className="subject">
                            {ticket.subject}
                        </div>
                        <div className="assignee">
                            {ticket.assignee.firstName} {ticket.assignee.lastName}
                        </div>
                    </div>
                </div>
            </div>
        );
    }
};

export default TicketListItem;