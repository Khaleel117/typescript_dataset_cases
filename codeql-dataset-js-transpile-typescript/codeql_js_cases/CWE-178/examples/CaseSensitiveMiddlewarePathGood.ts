//{fact rule=s3-object-user-metadata-key-case-sensitivity@1.0 defects=0}

const app = require('express')();

app.use(/\/admin\/.*/i, (req: { user: { isAdmin: any; }; }, res: { status: (arg0: number) => { (): any; new(): any; send: { (arg0: string): void; new(): any; }; }; }, next: () => void) => {
    if (!req.user.isAdmin) {
        res.status(401).send('Unauthorized');
    } else {
        next();
    }
});

app.get('/admin/users/:id', (req: { params: { id: string | number; }; }, res: { send: (arg0: any) => void; }) => {
    res.send(app.database.users[req.params.id]);
});


//{/fact}