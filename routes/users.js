const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const keys = require('../config/keys');
const passport = require('passport');
const nodemailer = require('nodemailer');

const validateLoginInput = require('../validation/login');
const validateRegisterInput = require('../validation/register');
const validateUpdateInput = require('../validation/update');
const validatePasswordInput = require('../validation/password');

const User = require('../models/User');

/* Login User */
router.post('/login', (req, res) => {
    const { errors, isValid } = validateLoginInput(req.body);

    if (!isValid) {
        return res.status(400).json(errors); 
    }

    const username = req.body.username;
    const password = req.body.password;

    User.findOne({username})
        .then(user => {
            if (!user) {
                errors.username = 'User not found';
                return res.status(404).json(errors);
            } else if (user.approved === false) {
                errors.username = 'Registration pending';
                return res.status(401).json(errors);
            } else {
                bcrypt.compare(password, user.password).then(isMatch => {
                    if (isMatch) {
                        /* JSON Web Token */
                        const payload = {
                            id: user.id,
                            firstName: user.firstName,
                            lastName: user.lastName,
                            role: user.role
                        }

                        jwt.sign(payload, keys.secretOrKey, (err, token) => {
                            res.json({
                                success: true,
                                token: 'Bearer ' + token
                            });
                        });
                    } else {
                        errors.password = 'Password incorrect';
                        return res.status(400).json(errors);
                    }
                });
            }
        });
});

/* Create User */
router.post('/', (req, res) => {
    const { errors, isValid } = validateRegisterInput(req.body);

    if (!isValid) {
        return res.status(400).json(errors);
    }

    User.findOne({ $or: [ {username: req.body.username}, {email: req.body.email} ]})
        .then(user => {
            if (user) {
                let errors = {};
                User.findOne({username: req.body.username}).then(user => {
                    if (user) {
                        errors.username = 'Username already exists';
                    }
                    User.findOne({email: req.body.email}).then(user => {
                        if (user) {
                            errors.email = 'Email already exists';
                        }
                        return res.status(400).json(errors);
                    });
                });
            } else {
                const newUser = new User({
                    username: req.body.username,
                    password: req.body.password,
                    email: req.body.email,
                    firstName: req.body.firstName,
                    lastName: req.body.lastName,
                    role: req.body.role,
                    approved: req.body.approved
                });

                bcrypt.genSalt(10, (err, salt) => {
                    bcrypt.hash(newUser.password, salt, (err, hash) => {
                        if (err) throw err;
                        newUser.password = hash;
                        newUser.save()
                            .then(user => res.json(user))
                            .catch(err => console.log(err));
                    });
                });
            }
        })
});

/* Retrieve Users */
router.get('/', passport.authenticate('jwt', {session: false}), (req, res) => {
    User.find({}).select('-password')
        .then(users => {
            if (!users) {
                errors.user = 'No users found';
                res.status(404).json(errors);
            } else {
                res.json(users);
            }
        })
        .catch(err => res.status(404).json(err));
});

/* Update User Info */
router.put('/:userId', passport.authenticate('jwt', {session: false}), (req, res) => {
    const { errors, isValid } = validateUpdateInput(req.body);

    if (!isValid) {
        return res.status(400).json(errors);
    }

    User.findByIdAndUpdate(req.params.userId, {
            $set: {
                username: req.body.username,
                email: req.body.email,
                firstName: req.body.firstName,
                lastName: req.body.lastName,
                role: req.body.role
            }
        }, {new: true})
        .then(user => {
            res.json(user);
        })
        .catch(err => res.status(404).json(err));
});

/* Update User Password */
router.put('/password/:userId', passport.authenticate('jwt', {session: false}), (req, res) => {
    const { errors, isValid } = validatePasswordInput(req.body);

    if (!isValid) {
        return res.status(400).json(errors);
    }
    
    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(req.body.password, salt, (err, hash) => {
            if (err) throw err;

            User.findByIdAndUpdate(req.params.userId, {
                $set: {
                    password: hash
                }
            }, {new: true})
            .then(user => {
                res.json(user);
            })
            .catch(err => res.status(404).json(err));
            
        });
    });
});

/* Delete User */
router.delete('/:userId', passport.authenticate('jwt', {session: false}), (req, res) => {
    User.findByIdAndRemove(req.params.userId) 
        .then(user => {
            res.json(user);
        })
        .catch(err => res.status(404).json(err));
});

/* Approve User Registration */
router.post('/approve/:userId', passport.authenticate('jwt', {session: false}), (req, res) => {
    User.findByIdAndUpdate(req.params.userId, {
        $set: {
            approved: true
        }
    }, {new: true})
    .then(user => {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: 'resourceplanner.mailer@gmail.com',
                pass: 'RPMailer123'
            }
        });
        
        const mailOptions = {
            from: 'resourceplanner.mailer@gmail.com',
            to: user.email,
            subject: 'Resource Planner Registration Approved',
            text: 'Your registration has been approved. You may now log in.'
        };

        transporter.sendMail(mailOptions, function(err, info) {
            if (err) {
                console.log(err);
            } else {
                console.log('Email sent: ' + info.response);
                res.json(user);
            }
        });
    })
    .catch(err => res.status(404).json(err));
});

/* Forgot Password */
router.post('/forgotpassword/:email', (req, res) => {
    const randomString = Math.random().toString(36).replace('0.', '');

    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(randomString, salt, (err, hash) => {
            if (err) throw err;

            User.findOneAndUpdate({ email: req.params.email }, {
                $set: {
                    password: hash
                }
            })
            .then(user => {
                const transporter = nodemailer.createTransport({
                    service: 'gmail',
                    auth: {
                        user: 'resourceplanner.mailer@gmail.com',
                        pass: 'RPMailer123'
                    }
                });
                
                const mailOptions = {
                    from: 'resourceplanner.mailer@gmail.com',
                    to: user.email,
                    subject: 'Resource Planner Password',
                    text: randomString
                };
    
                transporter.sendMail(mailOptions, function(err, info) {
                    if (err) {
                        console.log(err);
                    } else {
                        console.log('Email sent: ' + info.response);
                        res.json(user);
                    }
                });
            })
            .catch(err => res.status(404).json(err));

        });
    });
});

module.exports = router;