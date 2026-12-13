import fs from "fs";
import path from "path";
import sharp from "sharp";

function createIco(pngBuffers: Buffer[]): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngBuffers.length, 4);

  const entries: Buffer[] = [];
  let offset = 6 + pngBuffers.length * 16;

  for (const png of pngBuffers) {
    const width = png.readUInt32BE(16);
    const height = png.readUInt32BE(20);
    const entry = Buffer.alloc(16);
    entry.writeUInt8(width >= 256 ? 0 : width, 0);
    entry.writeUInt8(height >= 256 ? 0 : height, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += png.length;
  }

  return Buffer.concat([header, ...entries, ...pngBuffers]);
}

async function main() {
  const publicDir = path.join(process.cwd(), "public");
  const appDir = path.join(process.cwd(), "app");
  const logoPath = path.join(publicDir, "logo.png");

  const base = await sharp(logoPath)
    .ensureAlpha()
    .flatten({ background: { r: 11, g: 11, b: 14 } })
    .ensureAlpha()
    .png()
    .toBuffer();

  const renderIcon = (size: number) => sharp(base)
    .resize({
      width: size,
      height: size,
      fit: "contain",
      position: "centre",
      background: { r: 11, g: 11, b: 14, alpha: 1 },
      kernel: sharp.kernel.lanczos3,
    })
    .png({ palette: false, compressionLevel: 9 })
    .toBuffer();

  const png16 = await renderIcon(16);
  const png32 = await renderIcon(32);
  const png48 = await renderIcon(48);
  const png180 = await renderIcon(180);
  const png192 = await renderIcon(192);
  const png512 = await renderIcon(512);

  fs.writeFileSync(path.join(publicDir, "icon-32.png"), png32);
  fs.writeFileSync(path.join(publicDir, "apple-touch-icon.png"), png180);
  fs.writeFileSync(path.join(publicDir, "icon-192.png"), png192);
  fs.writeFileSync(path.join(publicDir, "icon-512.png"), png512);

  const icoBuffer = createIco([png16, png32, png48]);
  fs.writeFileSync(path.join(publicDir, "favicon.ico"), icoBuffer);
  fs.writeFileSync(path.join(appDir, "favicon.ico"), icoBuffer);
  console.log("Generated favicons and app icons from public/logo.png");
}

main().catch(console.error);
