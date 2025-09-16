import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect} from 'react-redux';
import TextAreaFieldGroup from './common/TextAreaFieldGroup';
import { addComment } from '../actions/ticketActions';

class CommentForm extends Component {
    constructor() {
        super();
        this.state = {
            comment: '',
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
        this.setState({[e.target.name]: e.target.value});
    }

    onSubmit(e) {
        e.preventDefault();
        
        const { user } = this.props.auth;
        const { ticketId } = this.props;
        
        const newComment = {
            comment: this.state.comment,
            author: user._id
        }

        this.props.addComment(ticketId, newComment);
        this.setState({
            comment: ''
        });
    }

    render() {
        const { errors } = this.state;

        return(
            <div>
                <div>
                    Leave a comment
                </div>
                <div className="comment-form mt-3 mb-3">
                    <form onSubmit={this.onSubmit}>
                        <div className="form-group">
                            <TextAreaFieldGroup
                                name="comment"
                                value={this.state.comment}
                                onChange={this.onChange}
                                error={errors.comment}
                            />
                            <button type="submit" className="btn btn-dark">Submit</button>
                        </div>
                    </form>
                </div>
            </div>
        );
    }
}

CommentForm.propTypes = {
    addComment: PropTypes.func.isRequired,
    auth: PropTypes.object.isRequired,
    errors: PropTypes.object.isRequired
}

const mapStateToProps = state => ({
    auth: state.auth,
    errors: state.errors
});

export default connect(mapStateToProps, { addComment })(CommentForm);