const sharp = require("sharp");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const MARK = path.join(ROOT, "public", "images", "finishmedia", "mark.svg");
(async () => {
  await sharp(MARK, { density: 384 })
    .resize(512, 512, { fit: "contain", background: { r: 250, g: 250, b: 250, alpha: 1 } })
    .png({ compressionLevel: 9 })
    .toFile(path.join(ROOT, "public", "images", "finishmedia", "logo.png"));
  console.log("wrote logo.png");
})();
