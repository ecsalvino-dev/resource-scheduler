import React, { Component } from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import { connect} from 'react-redux';
import { addAttachment } from '../actions/ticketActions';

class AttachmentForm extends Component {
    constructor() {
        super();
        this.state = {
            attachment: '',
            errors: {}
        };

        this.onChange = this.onChange.bind(this);
        this.onSubmit = this.onSubmit.bind(this);
    }

    componentWillReceiveProps(newProps) {
        if (newProps.errors) {
            this.setState({
                errors: newProps.errors
            });
        }
    }

    onChange(e) {
        this.setState({[e.target.name]: e.target.files});
    }

    onSubmit(e) {
        e.preventDefault();
        
        const { ticketId } = this.props;

        const newAttachment = new FormData();
        for (var i=0; i<this.state.attachment.length; i++) { 
            newAttachment.append('file', this.state.attachment[i]);
        }

        this.props.addAttachment(ticketId, newAttachment);
        this.setState({
            attachment: ''
        });
    }

    render() {
        const { errors } = this.state;

        return(
            <div>
                <div>
                    Upload Attachment
                </div>
                <div className="attachment-form mt-3 mb-3">
                    <form onSubmit={this.onSubmit}>
                        <div className="form-group file-upload mb-3">
                            <input 
                                className={classnames('form-control form-control-md mb-2', {
                                    'is-invalid': errors.attachment
                                })} 
                                type="file"
                                name="attachment"
                                multiple
                                onChange={this.onChange}
                            />
                            {errors && <div className="invalid-feedback">{errors.attachment}</div>}
                            <button type="submit" className="btn btn-dark">Upload</button>
                        </div>
                    </form>
                </div>
            </div>
        );
    }
}

AttachmentForm.propTypes = {
    addAttachment: PropTypes.func.isRequired,
    auth: PropTypes.object.isRequired,
    errors: PropTypes.object.isRequired
}

const mapStateToProps = state => ({
    auth: state.auth,
    errors: state.errors
});

export default connect(mapStateToProps, { addAttachment })(AttachmentForm);