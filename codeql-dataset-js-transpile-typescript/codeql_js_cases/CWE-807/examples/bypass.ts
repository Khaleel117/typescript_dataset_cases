//{fact rule=untrusted-data-in-decision@v1.0 defects=1}

var express = require('express');
var app = express();
// ...
app.get('/full-profile/:userId', function(req: { cookies: { loggedInUserId: any; }; params: { userId: any; }; }, res: any) {

    if (req.cookies.loggedInUserId !== req.params.userId) {
        // BAD: login decision made based on user controlled data
        requireLogin();
    } else {
        // ... show private information
    }

});


//{/fact}