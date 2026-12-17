import Link from "next/link"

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
