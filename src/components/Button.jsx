import clsx from "clsx"
import Link from "next/link"

const styles = {
  primary:
    "rounded-full bg-sky-300 py-2 px-4 text-sm font-semibold text-slate-900 hover:bg-sky-200 focus:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300/50 active:bg-sky-500",
  secondary:
    "rounded-full bg-white py-2 px-4 text-sm font-medium text-slate-900 ring-1 ring-slate-200 hover:bg-slate-100 focus:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400/50 active:text-slate-600 dark:bg-slate-800 dark:text-white dark:ring-0 dark:hover:bg-slate-700 dark:focus-visible:outline-white/50 dark:active:text-slate-400",
}

export function Button({ variant = "primary", className, href, ...props }) {
  className = clsx(styles[variant], className)

  return href ? (
    <Link href={href} className={className} {...props} />
  ) : (
    <button className={className} {...props} />
  )
}
