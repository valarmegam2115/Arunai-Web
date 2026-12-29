const sharp = require("sharp");
const fs = require("fs");
const path = require("path");
(async () => {
  const folder = path.join("public", "stats");
  for (const name of fs.readdirSync(folder)) {
    if (name.toLowerCase().endsWith(".png")) {
      const out = path.join(folder, name.replace(/\.png$/i, ".jpg"));
      await sharp(path.join(folder, name))
        .resize({ width: 900 })
        .jpeg({ quality: 82 })
        .toFile(out);
      console.log(name, "->", path.basename(out), Math.round(fs.statSync(out).size / 1024), "KB");
    }
  }
})();
