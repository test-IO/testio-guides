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
