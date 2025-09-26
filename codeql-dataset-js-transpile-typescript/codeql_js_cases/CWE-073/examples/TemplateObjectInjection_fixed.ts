//{fact rule=unrestricted-file-upload@v1.0 defects=0}

var app = require('express')();
app.set('view engine', 'hbs');

app.post('/', function (req: { body: { profile: any; }; }, res: { render: (arg0: string, arg1: { name: any; location: any; }) => void; }, next: any) {
    var profile = req.body.profile;
    res.render('index', {
        name: profile.name,
        location: profile.location
    });
}); 

//{/fact}