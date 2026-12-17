import fs from "node:fs"
import path from "node:path"

// Reads the pixel size of an image in public/ from the start of its file, for the {% screenshot %}
// tag. Only PNG and GIF, the formats the guides use. For anything else, or a missing file, it
// warns and returns null, and the screenshot is shown without a reserved size.
export function readImageSize(src) {
  if (!src?.startsWith("/") || src.startsWith("//")) return null

  let header = Buffer.alloc(24)
  try {
    let fd = fs.openSync(path.join(process.cwd(), "public", src), "r")
    try {
      fs.readSync(fd, header, 0, header.length, 0)
    } finally {
      fs.closeSync(fd)
    }
  } catch {
    console.warn(`[screenshot] Cannot read ${src}: no such file in public/`)
    return null
  }

  // PNG: 8-byte signature, then the IHDR chunk: width and height as 32-bit big-endian
  if (header.toString("latin1", 1, 4) === "PNG") {
    return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) }
  }
  // GIF: "GIF87a" or "GIF89a", then width and height as 16-bit little-endian
  if (header.toString("latin1", 0, 3) === "GIF") {
    return { width: header.readUInt16LE(6), height: header.readUInt16LE(8) }
  }

  console.warn(`[screenshot] Unknown size for ${src}: only PNG and GIF are read`)
  return null
}
