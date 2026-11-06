import { getChildLinks, isLinkInChildren } from "@/utils/helpers"
import { ChevronRightIcon } from "@heroicons/react/24/outline"
import clsx from "clsx"
import Link from "next/link"
import { useRouter } from "next/router"
import { Fragment, useState } from "react"

// A sidebar entry. An item with an `href` is a page link; one without is only a toggle that
// expands the pages nested under it.
export default function MenuItem({ item }) {
  const router = useRouter()
  const childLinks = getChildLinks(item)
  const hasChildren = childLinks.length > 0
  const isCurrent = Boolean(item.href) && item.href === router.pathname
  // True when this item's page, or a page nested under it, is the one shown.
  const isOnCurrentPath = () => isCurrent || isLinkInChildren(childLinks, router.pathname)

  const [open, setOpen] = useState(isOnCurrentPath)
  // Re-open this item when the route changes to it or to a page nested under it, without an
  // effect (see https://react.dev/learn/you-might-not-need-an-effect).
  const [prevPathname, setPrevPathname] = useState(router.pathname)
  if (router.pathname !== prevPathname) {
    setPrevPathname(router.pathname)
    if (isOnCurrentPath()) {
      setOpen(true)
    }
  }

  const handlerClick = (event) => {
    const chevron = event.target.closest("svg")
    if (chevron) {
      event.preventDefault()
      setOpen(!open)
    } else if (hasChildren && !open) {
      setOpen(!open)
    }
  }

  const className = clsx(
    "relative flex w-full items-center justify-between pl-3.5 before:pointer-events-none before:absolute before:top-1/2 before:-left-1 before:h-1.5 before:w-1.5 before:-translate-y-1/2 before:rounded-full",
    isCurrent
      ? "font-semibold text-sky-500 before:bg-sky-500"
      : "text-slate-500 before:hidden before:bg-slate-300 hover:text-slate-600 hover:before:block dark:text-slate-400 dark:before:bg-slate-700 dark:hover:text-slate-300"
  )
  const label = (
    <>
      {item.title}
      {hasChildren && (
        <ChevronRightIcon
          className={clsx("inline-block h-4 w-4 shrink-0", open ? "rotate-90" : "rotate-0")}
        />
      )}
    </>
  )

  return (
    <li>
      {item.href ? (
        <Link
          href={item.href}
          onClick={handlerClick}
          className={className}
          aria-selected={isCurrent}
        >
          {label}
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className={clsx(className, "cursor-pointer text-left")}
          aria-expanded={open}
        >
          {label}
        </button>
      )}
      {hasChildren && (
        <ul
          role="list"
          className={clsx(
            "mt-1 ml-3.5 space-y-2 border-l-2 border-slate-100 lg:border-slate-200 dark:border-slate-800",
            open ? "h-auto overflow-visible" : "h-0 overflow-hidden"
          )}
        >
          {item.children?.map((child, index) => (
            <MenuItem key={index} item={child} />
          ))}
          {item.groups?.map((group) => (
            <Fragment key={group.title}>
              <li className="pt-3 pl-3.5 text-xs font-semibold tracking-wide text-slate-700 uppercase first:pt-1 dark:text-slate-300">
                {group.title}
              </li>
              {group.links.map((link) => (
                <MenuItem key={link.href} item={link} />
              ))}
            </Fragment>
          ))}
        </ul>
      )}
    </li>
  )
}
