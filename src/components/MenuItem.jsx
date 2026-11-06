import { isLinkInChildren } from "@/utils/helpers"
import { ChevronRightIcon } from "@heroicons/react/24/outline"
import clsx from "clsx"
import Link from "next/link"
import { useRouter } from "next/router"
import { useState } from "react"

// A sidebar entry: an expandable item if it has `children`, otherwise a link to a page.
export default function MenuItem({ item }) {
  return item.children ? <ExpandableItem item={item} /> : <PageLink item={item} />
}

function PageLink({ item }) {
  const router = useRouter()
  const isCurrent = item.href === router.pathname

  return (
    <li>
      <Link
        href={item.href}
        className={clsx(
          "relative flex w-full items-center justify-between pl-3.5 before:pointer-events-none before:absolute before:top-1/2 before:-left-1 before:h-1.5 before:w-1.5 before:-translate-y-1/2 before:rounded-full",
          isCurrent
            ? "font-semibold text-sky-500 before:bg-sky-500"
            : "text-slate-500 before:hidden before:bg-slate-300 hover:text-slate-600 hover:before:block dark:text-slate-400 dark:before:bg-slate-700 dark:hover:text-slate-300"
        )}
        aria-selected={isCurrent}
      >
        {item.title}
      </Link>
    </li>
  )
}

// Clicking it only expands or collapses it. It starts expanded when it contains the current
// page or has `defaultExpanded`, and expands again when you navigate to a page inside it.
function ExpandableItem({ item }) {
  const router = useRouter()
  const containsCurrentPage = () => isLinkInChildren(item.children, router.pathname)

  const [open, setOpen] = useState(() => Boolean(item.defaultExpanded) || containsCurrentPage())
  // Re-open on navigation to a page inside this item, without an effect
  // (see https://react.dev/learn/you-might-not-need-an-effect).
  const [prevPathname, setPrevPathname] = useState(router.pathname)
  if (router.pathname !== prevPathname) {
    setPrevPathname(router.pathname)
    if (containsCurrentPage()) {
      setOpen(true)
    }
  }

  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        // Darker than page links, so the tree's structure stands out.
        className="flex w-full cursor-pointer items-center justify-between pl-3.5 text-left font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
      >
        {item.title}
        <ChevronRightIcon
          className={clsx("inline-block h-4 w-4 shrink-0", open ? "rotate-90" : "rotate-0")}
        />
      </button>
      <ul
        role="list"
        // When open, the gap above the first child matches the gap between items (space-y-2).
        // When collapsed, there's no margin, so the next item isn't pushed further down.
        className={clsx("ml-3.5 space-y-2", open ? "mt-2" : "h-0 overflow-hidden")}
      >
        {item.children.map((child, index) => (
          <MenuItem key={index} item={child} />
        ))}
      </ul>
    </li>
  )
}
