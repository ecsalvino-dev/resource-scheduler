import React, { Component } from 'react';

class CommentListItem extends Component {
    deleteCommentListItem() {
        let ticket = this.props.ticket;
        ticket.assignee = ticket.assignee._id;
        this.props.deleteComment(this.props.ticketId, this.props.ticket, this.props.comment._id);
    }

    render() {
        const { user, comment } = this.props;
        const dateCreated = new Date(comment.dateCreated);

        return (
            <div className="comment">
                <div className="row">
                </div>
                <div className="row">
                    <div className="col-10">
                        <div className="font-weight-bold">
                            {comment.author.firstName} {comment.author.lastName}
                        </div>
                    </div>
                    { user.id === comment.author._id ?
                        <div className="col-2">
                            <span onClick={this.deleteCommentListItem.bind(this)}>&times;</span>
                        </div>
                    : '' }
                </div>
                <div className="row">
                    <div className="col-12 comment-date-created">
                        {dateCreated.toLocaleDateString()}
                    </div>
                </div>
                <div className="row mb-2">
                    <div className="col-12">
                        {comment.comment}
                    </div>
                </div>
            </div>
        );
    }
};

export default CommentListItem;