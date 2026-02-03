const path = require('path');
const fs = require('fs');

const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '..');
const LOGO = path.join(ROOT, 'src', 'assets', 'accevate.png');

const ANDROID_SIZES = [
  { dir: 'mipmap-mdpi', size: 48 },
  { dir: 'mipmap-hdpi', size: 72 },
  { dir: 'mipmap-xhdpi', size: 96 },
  { dir: 'mipmap-xxhdpi', size: 144 },
  { dir: 'mipmap-xxxhdpi', size: 192 },
];

const IOS_SIZES = [40, 60, 58, 87, 80, 120, 180, 1024];

async function main() {
  if (!fs.existsSync(LOGO)) {
    console.error('Logo not found:', LOGO);
    process.exit(1);
  }

  const buffer = await sharp(LOGO)
    .resize(1024, 1024, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .png()
    .toBuffer();

  const image = sharp(buffer);

  const androidRes = path.join(ROOT, 'android', 'app', 'src', 'main', 'res');
  for (const { dir, size } of ANDROID_SIZES) {
    const outDir = path.join(androidRes, dir);
    const png = await image.clone().resize(size, size).png().toBuffer();
    fs.writeFileSync(path.join(outDir, 'ic_launcher.png'), png);
    fs.writeFileSync(path.join(outDir, 'ic_launcher_round.png'), png);
  }
  console.log('Android icons written.');

  const iosDir = path.join(ROOT, 'ios', 'AccevateApp', 'Images.xcassets', 'AppIcon.appiconset');
  const sizeToFilename = {};
  for (const size of IOS_SIZES) {
    const filename = `Icon-${size}.png`;
    const png = await image.clone().resize(size, size).png().toBuffer();
    fs.writeFileSync(path.join(iosDir, filename), png);
    sizeToFilename[size] = filename;
  }

  const contents = {
    images: [
      { idiom: 'iphone', scale: '2x', size: '20x20', filename: sizeToFilename[40] },
      { idiom: 'iphone', scale: '3x', size: '20x20', filename: sizeToFilename[60] },
      { idiom: 'iphone', scale: '2x', size: '29x29', filename: sizeToFilename[58] },
      { idiom: 'iphone', scale: '3x', size: '29x29', filename: sizeToFilename[87] },
      { idiom: 'iphone', scale: '2x', size: '40x40', filename: sizeToFilename[80] },
      { idiom: 'iphone', scale: '3x', size: '40x40', filename: sizeToFilename[120] },
      { idiom: 'iphone', scale: '2x', size: '60x60', filename: sizeToFilename[120] },
      { idiom: 'iphone', scale: '3x', size: '60x60', filename: sizeToFilename[180] },
      { idiom: 'ios-marketing', scale: '1x', size: '1024x1024', filename: sizeToFilename[1024] },
    ],
    info: { author: 'xcode', version: 1 },
  };
  fs.writeFileSync(path.join(iosDir, 'Contents.json'), JSON.stringify(contents, null, 2));
  console.log('iOS icons and Contents.json written.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
