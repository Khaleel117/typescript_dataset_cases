//{fact rule=code-injection@v1.0 defects=0}

import express from 'express';
var pug = require('pug');
const app = express()

app.post('/', (req: { query: { username: any; }; }, res: { send: (arg0: any) => void; }) => {
    var input = req.query.username;
    var template = `
doctype
html
head
    title= 'Hello world'
body
    form(action='/' method='post')
        input#name.form-control(type='text)
        button.btn.btn-primary(type='submit') Submit
    p Hello #{username}`
    var fn = pug.compile(template);
    var html = fn({username: input});
    res.send(html);
})

//{/fact}