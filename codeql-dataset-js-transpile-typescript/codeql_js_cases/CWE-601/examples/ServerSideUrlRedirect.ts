//{fact rule=open-redirect@v1.0 defects=1}

const app = require("express")();

app.get('/some/path', function(req: { param: (arg0: string) => any; }, res: { redirect: (arg0: any) => void; }) {
  // BAD: a request parameter is incorporated without validation into a URL redirect
  res.redirect(req.param("target"));
});


//{/fact}