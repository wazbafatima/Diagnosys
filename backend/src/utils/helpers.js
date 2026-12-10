const crypto = require('crypto');

// Device ke liye secure API Key (Token) generate karne ka function
exports.generateAgentToken = () => {
    return crypto.randomBytes(24).toString('hex');
};

// Date aur time ko achi format mein dikhane ka function
exports.formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short'
    });
};