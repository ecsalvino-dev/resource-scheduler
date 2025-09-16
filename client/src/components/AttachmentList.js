import React, { Component } from 'react';
import AttachmentListItem from './AttachmentListItem';
import AttachmentForm from './AttachmentForm';

class AttachmentList extends Component {
    render() {
        let attachmentList;
        let attachmentCount;
        const { attachments, ticketId } = this.props;
        if (attachments && attachments.length > 0) {
            attachmentList = attachments.sort(
                function(a,b) {
                    return new Date(b.dateCreated) - new Date(a.dateCreated);
                }
            ).map(attachment => (
                <AttachmentListItem key={attachment._id} attachment={attachment} />
            ));
            attachmentCount = attachments.length;
        } else {
            attachmentList = <small>No attachments found</small>;
            attachmentCount = 0;
        }

        return(
            <div className="attachments mt-3">
                <div className="attachments-header" data-toggle="collapse" data-target="#attachmentsAccordion">
                    Attachments ({attachmentCount})    
                </div>
                <div id="attachmentsAccordion" className="collapse">
                    {attachmentList}
                    <AttachmentForm ticketId={ticketId} />
                </div>
            </div>
        );
    }
}

export default AttachmentList;