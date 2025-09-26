//{fact rule=user-interface-misrepresentation-of-critical-information@1.0 defects=0}

var express = require('express'),
    app = express();


app.get('/', function (req: any, res: { set: (arg0: string, arg1: any) => void; send: (arg0: string) => void; get: (arg0: string) => string; }) {
    res.set('X-Frame-Options', value)
    res.send('X-Frame-Options: ' + res.get('X-Frame-Options'))
})

//{/fact}
