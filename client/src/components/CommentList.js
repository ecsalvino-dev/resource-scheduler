import React, { Component } from 'react';
import CommentListItem from './CommentListItem';
import CommentForm from './CommentForm';

class CommentList extends Component {
    render() {
        const { comments, ticketId, user } = this.props;
        let commentList;
        let commentCount
        
        if (comments && comments.length > 0) {
            commentList = comments.sort(
                function(a,b) {
                    return new Date(b.dateCreated) - new Date(a.dateCreated);
                }
            ).map(comment => (
                comment.comment === 'DELETED_BY_AUTHOR') ? <div key={comment._id} className="deleted_comment">Comment was deleted.</div>
                    : <CommentListItem key={comment._id} comment={comment} ticketId={ticketId} ticket={this.props.ticket} deleteComment={this.props.deleteComment} user={user} />
            );
            commentCount = comments.length;
        } else {
            commentList = <small>No comments found</small>;
            commentCount = 0;
        }

        return (
            <div className="comments mt-3">
                <div className="comments-header" data-toggle="collapse" data-target="#commentsAccordion">
                    Comments ({commentCount})    
                </div>
                <div id="commentsAccordion" className="collapse">
                    {commentList}
                    <CommentForm ticketId={ticketId} />
                </div>
            </div>
        );
    }
}

export default CommentList;