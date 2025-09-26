const app = require("express")(),
      pg = require("pg"),
      pool = new pg.Pool(config);

//{fact rule=sql-injection@v1.0 defects=1}

app.get("search", function handler(req: { params: { category: string; }; }, res: any) {
  // BAD: the category might have SQL special characters in it
  var query1 =
    "SELECT ITEM,PRICE FROM PRODUCT WHERE ITEM_CATEGORY='" +
    req.params.category +
    "' ORDER BY PRICE";
  pool.query(query1, [], function(err: any, results: any) {
    // process results
  });

//{/fact}

//{fact rule=sql-injection@v1.0 defects=0}

  // GOOD: use parameters
  var query2 =
    "SELECT ITEM,PRICE FROM PRODUCT WHERE ITEM_CATEGORY=$1" + " ORDER BY PRICE";
  pool.query(query2, [req.params.category], function(err: any, results: any) {
    // process results
  });
});

//{/fact}