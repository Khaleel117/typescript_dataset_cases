//{fact rule=clear-text-credentials@v1.0 defects=1}

import crypto from "crypto";
function hashPassword(password) {
    var hasher = crypto.createHash('md5');
    var hashed = hasher.update(password).digest("hex"); // BAD
    return hashed;
}


//{/fact}