const express = require('express');
const router = express.Router();
const passport = require('passport');
const fs = require('fs');
const multer = require('multer');

const validateTicketInput = require('../validation/tickets');
const validateAttachmentInput = require('../validation/attachments');
const validateCommentInput = require('../validation/comments');

const Ticket =  require('../models/Ticket');

/* Create Ticket */
router.post('/', passport.authenticate('jwt', {session: false}), (req, res) => {
    const { errors, isValid } = validateTicketInput(req.body);

    if (!isValid) {
        return res.status(400).json(errors);
    }

    const newTicket = new Ticket({
        project: req.body.project,
        subject: req.body.subject,
        body: req.body.body,
        author: req.user.id,
        assignee: req.body.assignee,
        timeAllocation: req.body.timeAllocation,
        status: req.body.status,
        priority: req.body.priority,
        effort: req.body.effort,
        dateCreated: Date.now()
    });

    newTicket.save()
        .then(ticket => ticket.populate('assignee').execPopulate().then(ticket => res.json(ticket)))
        .catch(err => res.json(err));
});

/* Retrieve Ticket */
router.get('/:ticketId', passport.authenticate('jwt', {session: false}), (req, res) => {
    const errors = {};
    
    Ticket.findById(req.params.ticketId)
        .populate('assignee')
        .populate('attachments.author')
        .populate('comments.author')
        .then(ticket => {
            if (!ticket) {
                errors.ticket = 'Ticket not found';
                res.status(404).json(errors);
            } else {
                res.json(ticket);
            }
        })
        .catch(err => res.status(404).json(err));
});

/* Retrieve Tickets */
router.get('/', passport.authenticate('jwt', {session: false}), (req, res) => {
    const errors = {};

    Ticket.find({deleted: false})
        .select('_id project subject body author assignee timeAllocation status priority effort dateCreated')
        .populate('assignee')
        .then(tickets => {
            if (!tickets) {
                errors.ticket = 'Ticket not found';
                res.status(404).json(errors);
            } else {
                res.json(tickets);
            }
        })
        .catch(err => res.status(404).json(err));
});

/* Retrieve Tickets By Assignee */
router.get('/assignee/:userId', passport.authenticate('jwt', {session: false}), (req, res) => {
    const errors = {};

    Ticket.find({ assignee: req.params.userId })
        .populate('assignee')
        .then(tickets => {
            if (!tickets) {
                errors.ticket = 'Ticket not found';
                res.status(404).json(errors);
            } else {
                res.json(tickets);
            }
        })
        .catch(err => res.status(404).json(err));
});

/* Update Ticket */
router.put('/:ticketId', passport.authenticate('jwt', {session: false}), (req, res) => {
    const { errors, isValid } = validateTicketInput(req.body);

    if (!isValid) {
        return res.status(400).json(errors);
    }

    Ticket.findByIdAndUpdate(req.params.ticketId, {
            $set: {
                project: req.body.project,
                subject: req.body.subject,
                body: req.body.body,
                assignee: req.body.assignee,
                timeAllocation: req.body.timeAllocation,
                status: req.body.status,
                priority: req.body.priority,
                effort: req.body.effort,
                attachments: req.body.attachments,
                comments: req.body.comments
            }
        }, {new: true})
        .populate('assignee')
        .then(ticket => {
            res.json(ticket);
        })
        .catch(err => res.status(404).json(err));
});

/* Delete Ticket */
router.delete('/:ticketId', passport.authenticate('jwt', {session: false}), (req, res) => {
    /*Ticket.findByIdAndRemove(req.params.ticketId)
        .then(ticket => {
            res.json(ticket);
        })
        .catch(err => res.status(404).json(err));*/
    Ticket.findByIdAndUpdate(req.params.ticketId, {
        $set: {
            deleted: true
        }
    }, {new: true})
    .populate('assignee')
    .then(ticket => {
        res.json(ticket);
    })
    .catch(err => res.status(404).json(err));
});

/* Add Attachment */
router.post('/attachment/:ticketId', passport.authenticate('jwt', { session: false }), (req, res) => {
    /*const { errors, isValid } = validateAttachmentInput(req.body);

    if (!isValid) {
        return res.status(400).json(errors);
    }*/

    let fileName;

    fs.mkdir('uploads', err => {
        if (err && err.code != 'EEXIST') throw err;

        fs.mkdir(`uploads/${req.params.ticketId}`, err => {      
            if (err && err.code != 'EEXIST') throw err;

            const storage = multer.diskStorage({
                destination: (req, file, cb) => {
                    cb(null, `uploads/${req.params.ticketId}`);
                },
                filename: (req, file, cb) => {
                    fileName = Date.now() + '-' + file.originalname;
                    cb(null, fileName);
                }
            });
    
            const upload = multer({ storage: storage }).array('file');
            upload(req, res, (err) => {
                if (err instanceof multer.MulterError) {
                    return res.status(500).json(err);
                } else if (err) {
                    return res.status(500).json(err);
                }

                Ticket.findById(req.params.ticketId)
                    .then(ticket => {
                        const newAttachment = {
                            filename: fileName,
                            filepath: `uploads/${req.params.ticketId}/${fileName}`,
                            author: req.user.id,
                            dateCreated: Date.now()
                        };

                        ticket.attachments.unshift(newAttachment);
                        ticket.save().then(ticket.populate('attachments.author').populate('comments.author').execPopulate().then(ticket => res.json(ticket)));
                    })
                    //.catch(err => res.status(404).json({ ticketnotfound: 'Ticket not found' }));
                    .catch(err => console.log(err));

                //return res.status(200).send(req.file);
            });
        });
    });
});

/* Download Attachment */
router.get('/attachment/:ticketId/:fileName', passport.authenticate('jwt', { session: false }), (req, res) => {
    const file = `uploads/${req.params.ticketId}/${req.params.fileName}`;
    res.download(file, req.params.fileName);
});

/* Add Comment */
router.post('/comment/:ticketId', passport.authenticate('jwt', { session: false }), (req, res) => {
    const { errors, isValid } = validateCommentInput(req.body);

    if (!isValid) {
        return res.status(400).json(errors);
    }

    Ticket.findById(req.params.ticketId)
        .then(ticket => {
            const newComment = {
                comment: req.body.comment,
                author: req.user.id,
                dateCreated: Date.now()
            };

            ticket.comments.unshift(newComment);
            ticket.save().then(ticket.populate('attachments.author').populate('comments.author').execPopulate().then(ticket => res.json(ticket)));
        })
        .catch(err => res.status(404).json({ ticketnotfound: 'Ticket not found' }));
});

/* Delete Comment */
router.put('/comment/:ticketId/:commentId', passport.authenticate('jwt', {session: false}), (req, res) => {
    Ticket.findOneAndUpdate(
        {
            '_id': req.params.ticketId,
            'comments._id': req.params.commentId
        },
        {
            $set: {
                'comments.$.comment': 'DELETED_BY_AUTHOR'
            }
        }, {new: true})
        .populate('assignee')
        .then(ticket => {
            res.json(ticket);
        })
        .catch(err => res.status(404).json(err));
});

module.exports = router;