import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect} from 'react-redux';
import { getAttachment } from '../actions/ticketActions';

class AttachmentListItem extends Component {
    constructor() {
        super();
        this.state = {
            downloadUrl: "#"
        }

        this.downloadFile = this.downloadFile.bind(this);
    }

    downloadFile() {
        const { ticket } = this.props;
        const { attachment } = this.props;
        this.props.getAttachment(ticket._id, attachment.filename);
    }

    render() {
        const { attachment } = this.props;
        const dateCreated = new Date(attachment.dateCreated);

        return (
            <div className="attachment">
                <div className="row">
                    <div className="col-8">
                        <div className="font-weight-bold">
                            {attachment.author.firstName} {attachment.author.lastName}
                        </div>
                    </div>
                    <div className="col-4">
                        <div className="float-right">
                            {dateCreated.toLocaleDateString()}
                        </div>
                    </div>
                </div>
                <div className="row mb-2">
                    <div className="col-12">
                        <span className="file-download" onClick={this.downloadFile}>
                            {attachment.filename}
                        </span>
                    </div>
                </div>
            </div>
        );
    }
};

AttachmentListItem.propTypes = {
    getAttachment: PropTypes.func.isRequired,
    ticket: PropTypes.object.isRequired
}

const mapStateToProps = state => ({
    ticket: state.tickets.ticket
});

export default connect(mapStateToProps, { getAttachment })(AttachmentListItem);