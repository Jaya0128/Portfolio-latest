import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const WIDTH = 1200;
const HEIGHT = 630;

const PAPER = [0xf3, 0xed, 0xe2, 0xff];
const INK = [0x1f, 0x1c, 0x19, 0xff];
const MARIGOLD = [0xff, 0xb5, 0x11, 0xff];
const PINK = [0xff, 0x48, 0xb0, 0xff];

// Minimal 5x7 uppercase/lowercase bitmap glyphs for crisp dependency-free OG text
const FONT = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  C: ["01111", "10000", "10000", "10000", "10000", "10000", "01111"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  G: ["01111", "10000", "10000", "10111", "10001", "10001", "01111"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  I: ["01110", "00100", "00100", "00100", "00100", "00100", "01110"],
  J: ["00111", "00010", "00010", "00010", "10010", "10010", "01100"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  W: ["10001", "10001", "10001", "10101", "10101", "11011", "10001"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  ".": ["00000", "00000", "00000", "00000", "00000", "01100", "01100"],
  "-": ["00000", "00000", "00000", "11111", "00000", "00000", "00000"],
  " ": ["00000", "00000", "00000", "00000", "00000", "00000", "00000"],
};

const buf = Buffer.alloc(WIDTH * HEIGHT * 4);

function setPixel(x, y, rgba) {
  if (x < 0 || x >= WIDTH || y < 0 || y >= HEIGHT) return;
  const idx = (y * WIDTH + x) * 4;
  buf[idx] = rgba[0];
  buf[idx + 1] = rgba[1];
  buf[idx + 2] = rgba[2];
  buf[idx + 3] = rgba[3];
}

function fillRect(x, y, w, h, rgba) {
  const xEnd = Math.min(WIDTH, Math.floor(x + w));
  const yEnd = Math.min(HEIGHT, Math.floor(y + h));
  for (let py = Math.max(0, Math.floor(y)); py < yEnd; py++) {
    for (let px = Math.max(0, Math.floor(x)); px < xEnd; px++) {
      setPixel(px, py, rgba);
    }
  }
}

function strokeRect(x, y, w, h, thickness, rgba) {
  fillRect(x, y, w, thickness, rgba);
  fillRect(x, y + h - thickness, w, thickness, rgba);
  fillRect(x, y, thickness, h, rgba);
  fillRect(x + w - thickness, y, thickness, h, rgba);
}

function drawText(text, startX, startY, scale, rgba) {
  let cursorX = startX;
  for (const ch of text.toUpperCase()) {
    const glyph = FONT[ch] ?? FONT[" "];
    for (let row = 0; row < glyph.length; row++) {
      for (let col = 0; col < glyph[row].length; col++) {
        if (glyph[row][col] === "1") {
          fillRect(
            cursorX + col * scale,
            startY + row * scale,
            scale,
            scale,
            rgba
          );
        }
      }
    }
    cursorX += 6 * scale;
  }
}

function crc32(data) {
  let crc = 0xffffffff;
  for (let i = 0; i < data.length; i++) {
    crc ^= data[i];
    for (let b = 0; b < 8; b++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

// 1. Paper background
fillRect(0, 0, WIDTH, HEIGHT, PAPER);

// 2. Decorative halftone dots in top-right corner
for (let y = 40; y < 220; y += 18) {
  for (let x = 860; x < 1140; x += 18) {
    fillRect(x, y, 4, 4, [0x1f, 0x1c, 0x19, 0x35]);
  }
}

// 3. Hard ink shadow + marigold riso card
fillRect(88, 98, 1024, 434, INK);
fillRect(76, 86, 1024, 434, MARIGOLD);
strokeRect(76, 86, 1024, 434, 4, INK);

// 4. Small pink misregistered sticker accent
fillRect(126, 134, 340, 42, INK);
fillRect(120, 128, 340, 42, PINK);
strokeRect(120, 128, 340, 42, 3, INK);
drawText("JAYA PRABHA", 140, 139, 3, INK);

// 5. Hero display line
drawText("ASK ME ABOUT", 120, 224, 11, INK);
drawText("MY WORK.", 120, 324, 11, INK);

// 6. Subtitle
drawText("APPLIED AI ENGINEER - BENGALURU", 120, 448, 4, INK);

// Encode PNG
const raw = Buffer.alloc(HEIGHT * (1 + WIDTH * 4));
for (let y = 0; y < HEIGHT; y++) {
  const rowStart = y * (1 + WIDTH * 4);
  raw[rowStart] = 0; // filter None
  buf.copy(raw, rowStart + 1, y * WIDTH * 4, (y + 1) * WIDTH * 4);
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(WIDTH, 0);
ihdr.writeUInt32BE(HEIGHT, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 6; // RGBA
ihdr[10] = 0;
ihdr[11] = 0;
ihdr[12] = 0;

const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk("IHDR", ihdr),
  chunk("IDAT", zlib.deflateSync(raw)),
  chunk("IEND", Buffer.alloc(0)),
]);

const outPath = path.resolve("public/og-image.png");
fs.writeFileSync(outPath, png);
console.log(`Generated ${outPath} (${WIDTH}x${HEIGHT})`);
