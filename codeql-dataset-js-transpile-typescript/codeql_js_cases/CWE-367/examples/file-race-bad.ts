//{fact rule=file-race-bad@v1.0 defects=1}

import fs from "fs";
import os from "os";
import path from "path";

const filePath = path.join(os.tmpdir(), "my-temp-file.txt");

if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, "Hello", { mode: 0o600 });
}


//{/fact}
