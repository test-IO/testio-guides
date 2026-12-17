import Link from "next/link"

// Renders links written in the Markdown pages. Internal links go through Next.js, so the
// page changes without a full reload and the sidebar keeps the items you expanded. External
// links, same-page #anchors, and links that open in a new tab stay plain <a> tags.
// External links (http://, https:// or //) open in a new tab unless the page sets a target.
export function DocLink({ href = "", target, rel, children, ...props }) {
  if (href.startsWith("/") && !href.startsWith("//") && !target) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    )
  }

  let isExternal = /^(https?:)?\/\//i.test(href)
  if (isExternal && !target) target = "_blank"
  if (target === "_blank" && !rel) rel = "noopener noreferrer"

  return (
    <a href={href} target={target} rel={rel} {...props}>
      {children}
    </a>
  )
}
