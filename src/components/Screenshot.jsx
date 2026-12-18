import clsx from "clsx"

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
