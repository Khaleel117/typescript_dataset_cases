//{fact rule=user-interface-misrepresentation-of-critical-information@v1.0 defects=1}

var express = require('express'),
    app = express();


app.get('/', function (req: any, res: { send: (arg0: string) => void; get: (arg0: string) => string; }) {
    res.send('X-Frame-Options: ' + res.get('X-Frame-Options'))
})

//{/fact}
