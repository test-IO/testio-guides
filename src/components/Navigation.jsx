import clsx from "clsx"
import Link from "next/link"

import MenuItem from "./MenuItem"

export function Navigation({ navigation, main, className }) {
  return (
    <nav className={clsx("text-base lg:text-sm", className)}>
      <ul role="list" className="space-y-9">
        {navigation.map((section) => (
          <li key={section.title}>
            <h2 className="font-display font-medium text-slate-900 dark:text-white">
              {section.title}
            </h2>
            <ul
              role="list"
              className="mt-2 space-y-2 border-l-2 border-slate-100 lg:border-slate-200 dark:border-slate-800"
            >
              {section.links.map((link, index) => (
                <MenuItem key={index} item={link} />
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  )
}
