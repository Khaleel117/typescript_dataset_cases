//{fact rule=cross-site-request-forgery@v1.0 defects=1}

import http from 'http';

const server = http.createServer((req: any, res: { setHeader: (arg0: string, arg1: string) => void; writeHead: (arg0: number, arg1: { 'Content-Type': string; }) => void; end: (arg0: string) => void; }) => {
    res.setHeader("Set-Cookie", `authKey=${makeAuthkey()}; secure; httpOnly; SameSite=None`);
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h2>Hello world</h2>');
});

//{/fact}