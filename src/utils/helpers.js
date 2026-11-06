// Flattens sidebar items into the list of pages, in sidebar order. Items without an `href`
// are toggles, not pages, so only the pages nested under them are included.
export function getAllLinks(array) {
  const output = []
  array.forEach((item) => {
    if (item.href) {
      output.push({ title: item.title, href: item.href })
    }
    if (item.children) {
      output.push(...getAllLinks(item.children))
    }
  })
  return output
}

export function isLinkInChildren(array, link) {
  for (const item of array) {
    if (item.href === link || (item.children && isLinkInChildren(item.children, link))) {
      return true
    }
  }
  return false
}
