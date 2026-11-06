import Link from "next/link"

// Renders links written in the Markdown pages. Internal links go through Next.js, so the
// page changes without a full reload and the sidebar keeps the items you expanded. External
// links, same-page #anchors, and links that open in a new tab stay plain <a> tags.
export function DocLink({ href = "", target, children, ...props }) {
  if (href.startsWith("/") && !href.startsWith("//") && !target) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <a href={href} target={target} {...props}>
      {children}
    </a>
  )
}
