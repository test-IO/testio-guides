import clsx from "clsx"

// width and height are the image's pixel size, added at build time by the screenshot tag in
// markdoc/tags.js. They let the browser reserve the space before the image loads.
// --screenshot-width is for "narrow" screenshots, which are shown at that size (tailwind.css).
export function Screenshot({ src, alt, caption, type, width, height }) {
  return (
    <figure className={type}>
      <img
        alt={alt}
        src={src}
        width={width}
        height={height}
        style={{ width: "100%", "--screenshot-width": width ? `${width}px` : undefined }}
      />
      <figcaption className={clsx("text-gray-500", "text-center italic")}>{caption}</figcaption>
    </figure>
  )
}
