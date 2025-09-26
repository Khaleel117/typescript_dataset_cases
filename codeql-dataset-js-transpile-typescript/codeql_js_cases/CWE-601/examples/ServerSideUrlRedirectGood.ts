//{fact rule=open-redirect@v1.0 defects=0}

const app = require("express")();

const VALID_REDIRECT = "http://cwe.mitre.org/data/definitions/601.html";

app.get('/some/path', function(req: { param: (arg0: string) => any; }, res: { redirect: (arg0: any) => void; }) {
  // GOOD: the request parameter is validated against a known fixed string
  let target = req.param("target");
  if (VALID_REDIRECT === target)
    res.redirect(target);
});


//{/fact}