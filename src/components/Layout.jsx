import { Hero } from "@/components/Hero"
import { Logo, LogoDarkMode, Logomark } from "@/components/Logo"
import { MobileNavigation } from "@/components/MobileNavigation"
import { Navigation } from "@/components/Navigation"
import { Prose } from "@/components/Prose"
import { Search } from "@/components/Search"
import { ThemeSelector } from "@/components/ThemeSelector"
import main from "@/data/main"
import navigation from "@/data/navigation"
import { getAllLinks } from "@/utils/helpers"
import { findCurrentSection, scrollToAnchor } from "@/utils/navigation"
import clsx from "clsx"
import Link from "next/link"
import { useRouter } from "next/router"
import { useEffect, useState } from "react"

function GitHubIcon(props) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" {...props}>
      <path d="M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.84 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.95 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z" />
    </svg>
  )
}

function Header({ main, navigation, isHomePage }) {
  let [isScrolled, setIsScrolled] = useState(false)
  let router = useRouter()

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 0)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  const handleNavClick = (e, anchor) => {
    e.preventDefault()
    scrollToAnchor(anchor, router)
  }

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 flex flex-wrap items-center justify-between px-4 py-5 transition duration-500 sm:px-6 lg:px-8",
        // Transparent at the top of the page; translucent and blurred once scrolled
        isScrolled
          ? "bg-white/95 backdrop-blur-sm dark:bg-slate-900/95 [@supports(backdrop-filter:blur(0))]:bg-white/75 dark:[@supports(backdrop-filter:blur(0))]:bg-slate-900/75"
          : "bg-transparent"
      )}
    >
      <div className="mr-6 flex lg:hidden">
        <MobileNavigation main={main} navigation={navigation} />
      </div>
      <div className="relative flex grow basis-0 items-center">
        <Link href="/" aria-label="Home page">
          <Logomark className="h-6 w-6 lg:hidden" />
          <span className="hidden lg:block">
            {/* max-w-none: keep the logo's proportions instead of narrowing it when the header is tight */}
            <Logo className="block h-10 w-auto max-w-none fill-slate-700 dark:hidden dark:fill-sky-100" />
            <LogoDarkMode className="hidden h-10 w-auto max-w-none fill-slate-700 dark:block dark:fill-sky-100" />
          </span>
        </Link>
      </div>
      <div className="-my-5 mr-6 sm:mr-8 md:mr-4">{<Search />}</div>
      {/* Top Navigation Links - Only show when NOT on homepage */}
      {!isHomePage && (
        <nav className="mr-6 hidden items-center gap-6 lg:flex">
          <Link
            href="/#getting-started"
            onClick={(e) => handleNavClick(e, "getting-started")}
            className="text-sm font-medium text-slate-700 transition-colors hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
          >
            Get Started
          </Link>
          <Link
            href="/#integrations"
            onClick={(e) => handleNavClick(e, "integrations")}
            className="text-sm font-medium text-slate-700 transition-colors hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
          >
            Integrations
          </Link>
          <Link
            href="/#api-reference"
            onClick={(e) => handleNavClick(e, "api-reference")}
            className="text-sm font-medium text-slate-700 transition-colors hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
          >
            API Reference
          </Link>
        </nav>
      )}
      <div className="relative flex basis-0 justify-end gap-6 sm:gap-8">
        <ThemeSelector className="relative z-10" />
        <Link
          href="https://github.com/test-IO/testio-guides"
          className="group hidden"
          aria-label="GitHub"
        >
          <GitHubIcon className="h-6 w-6 fill-slate-400 group-hover:fill-slate-500 dark:group-hover:fill-slate-300" />
        </Link>
      </div>
    </header>
  )
}

function useTableOfContents(tableOfContents) {
  let [currentSection, setCurrentSection] = useState(tableOfContents[0]?.id)

  useEffect(() => {
    if (tableOfContents.length === 0) return
    let ids = tableOfContents.flatMap((node) => [
      node.id,
      ...node.children.map((child) => child.id),
    ])

    // A heading counts as reached once it is no lower than its scroll-margin from the top of
    // the window, which is where clicking its link puts it (1px of slack for rounding).
    // Measured on each scroll, not once, because fonts loading or resizing the window move
    // the headings.
    function onScroll() {
      let current = ids[0]
      for (let id of ids) {
        let el = document.getElementById(id)
        if (!el) continue
        let scrollMt = parseFloat(window.getComputedStyle(el).scrollMarginTop)
        if (el.getBoundingClientRect().top - scrollMt <= 1) {
          current = id
        } else {
          break
        }
      }
      setCurrentSection(current)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener("scroll", onScroll)
    }
  }, [tableOfContents])

  return currentSection
}

export function Layout({ children, title, tableOfContents }) {
  let router = useRouter()
  let isHomePage = router.pathname === "/"
  let allLinks = navigation.flatMap((section) => getAllLinks(section.links))
  let linkIndex = allLinks.findIndex((link) => link.href === router.pathname)
  let previousPage = allLinks[linkIndex - 1]
  let nextPage = allLinks[linkIndex + 1]
  let { section, childSection } = findCurrentSection(navigation, router.pathname)
  if (!section) section = childSection

  let currentSection = useTableOfContents(tableOfContents)

  function isActive(section) {
    if (section.id === currentSection) {
      return true
    }
    if (!section.children) {
      return false
    }
    return section.children.findIndex(isActive) > -1
  }

  return (
    <>
      <Header main={main} navigation={navigation} isHomePage={isHomePage} />

      {isHomePage && <Hero />}

      <div className="relative mx-auto flex justify-center sm:px-2 lg:px-8 xl:px-12">
        <div className="hidden lg:relative lg:block lg:flex-none">
          <div className="absolute top-16 right-0 bottom-0 h-12 w-px bg-linear-to-t from-slate-200 dark:from-slate-800" />
          <div className="absolute top-28 right-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800" />
          <div className="side-scrollbar sticky top-18 -ml-1 h-[calc(100vh-4.5rem)] overflow-x-hidden overflow-y-auto pt-4 pb-16 pl-1">
            <Navigation navigation={navigation} main={main} className="w-64 pr-8" />
          </div>
        </div>
        <div className="max-w-2xl min-w-0 flex-auto px-4 py-16 lg:max-w-none lg:pr-0 lg:pl-8 xl:px-16">
          <article>
            {(title || section) && (
              <header className="mb-9 space-y-1">
                {section && (
                  <p className="font-display text-sm font-medium text-sky-500">{section.title}</p>
                )}
                {title && (
                  // Same scroll margin as the headings in Prose.jsx, for the "Get Started" link
                  <h1
                    id={isHomePage ? "getting-started" : undefined}
                    className="font-display scroll-mt-28 text-3xl tracking-tight text-slate-900 lg:scroll-mt-34 dark:text-white"
                  >
                    {title}
                  </h1>
                )}
              </header>
            )}
            {/* Below xl the "On this page" column is hidden, so list the page's sections here
                instead. Top-level sections only, to keep it short; pages with one section skip it. */}
            {tableOfContents.length > 1 && (
              <nav
                aria-labelledby="on-this-page-top-title"
                className="mb-9 rounded-xl border border-slate-200 px-5 py-4 xl:hidden dark:border-slate-800"
              >
                <p
                  id="on-this-page-top-title"
                  className="font-display text-sm font-medium text-slate-900 dark:text-white"
                >
                  On this page
                </p>
                <ol role="list" className="mt-3 space-y-2 text-sm">
                  {tableOfContents.map((section) => (
                    <li key={section.id}>
                      <Link
                        href={`#${section.id}`}
                        className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300"
                      >
                        {section.title}
                      </Link>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <Prose>{children}</Prose>
          </article>
          <dl className="mt-12 flex border-t border-slate-200 pt-6 dark:border-slate-800">
            {previousPage && (
              <div>
                <dt className="font-display text-sm font-medium text-slate-900 dark:text-white">
                  Previous
                </dt>
                <dd className="mt-1">
                  <Link
                    href={previousPage.href}
                    className="text-base font-semibold text-slate-500 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-300"
                  >
                    <span aria-hidden="true">&larr;</span> {previousPage.title}
                  </Link>
                </dd>
              </div>
            )}
            {nextPage && (
              <div className="ml-auto text-right">
                <dt className="font-display text-sm font-medium text-slate-900 dark:text-white">
                  Next
                </dt>
                <dd className="mt-1">
                  <Link
                    href={nextPage.href}
                    className="text-base font-semibold text-slate-500 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-300"
                  >
                    {nextPage.title} <span aria-hidden="true">&rarr;</span>
                  </Link>
                </dd>
              </div>
            )}
          </dl>
        </div>
        <div className="side-scrollbar hidden xl:sticky xl:top-18 xl:-mr-6 xl:block xl:h-[calc(100vh-4.5rem)] xl:flex-none xl:overflow-y-auto xl:py-16 xl:pr-6">
          <nav aria-labelledby="on-this-page-title" className="w-56">
            {tableOfContents.length > 0 && (
              <>
                <h2
                  id="on-this-page-title"
                  className="font-display text-sm font-medium text-slate-900 dark:text-white"
                >
                  On this page
                </h2>
                <ol role="list" className="mt-4 space-y-3 text-sm">
                  {tableOfContents.map((section) => (
                    <li key={section.id}>
                      <h3>
                        <Link
                          href={`#${section.id}`}
                          className={clsx(
                            isActive(section)
                              ? "text-sky-500"
                              : "font-normal text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300"
                          )}
                        >
                          {section.title}
                        </Link>
                      </h3>
                      {section.children.length > 0 && (
                        <ol
                          role="list"
                          className="mt-2 space-y-3 pl-5 text-slate-500 dark:text-slate-400"
                        >
                          {section.children.map((subSection) => (
                            <li key={subSection.id}>
                              <Link
                                href={`#${subSection.id}`}
                                className={
                                  isActive(subSection)
                                    ? "text-sky-500"
                                    : "hover:text-slate-600 dark:hover:text-slate-300"
                                }
                              >
                                {subSection.title}
                              </Link>
                            </li>
                          ))}
                        </ol>
                      )}
                    </li>
                  ))}
                </ol>
              </>
            )}
          </nav>
        </div>
      </div>
    </>
  )
}
