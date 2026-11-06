// The links nested under a sidebar item, in sidebar order: its children first, then the
// links of its labelled groups.
export function getChildLinks(item) {
  return [...(item.children ?? []), ...(item.groups ?? []).flatMap((group) => group.links)]
}

// Flattens sidebar items into the list of pages, in sidebar order. Items without an `href`
// are toggles, not pages, so only the pages nested under them are included.
export function getAllLinks(array) {
  const output = []
  array.forEach((item) => {
    if (item.href) {
      output.push({ title: item.title, href: item.href })
    }
    output.push(...getAllLinks(getChildLinks(item)))
  })
  return output
}

export function isLinkInChildren(array, link) {
  for (const item of array) {
    if (item.href === link || isLinkInChildren(getChildLinks(item), link)) {
      return true
    }
  }
  return false
}
