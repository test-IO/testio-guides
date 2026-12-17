import { Callout } from "@/components/Callout"
import { CodeRef } from "@/components/CodeRef"
import { DocLink } from "@/components/DocLink"
import { GridList } from "@/components/GridList"
import { QuickLink, QuickLinks } from "@/components/QuickLinks"
import { Screenshot } from "@/components/Screenshot"
import { YouTube } from "@/components/YouTube"
import { Tag } from "@markdoc/markdoc"
import { comment, head, link, script } from "@markdoc/next.js/tags"

const tags = {
  figure: {
    selfClosing: true,
    attributes: {
      src: { type: String },
      alt: { type: String },
      caption: { type: String },
    },
    render: ({ src, alt = "", caption }) => (
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
        <figcaption>{caption}</figcaption>
      </figure>
    ),
  },
  "grid-list": {
    render: GridList,
    children: ["list"],
    attributes: {
      columns: { type: Number, default: 2 },
    },
  },
  "quick-links": {
    render: QuickLinks,
  },
  "quick-link": {
    selfClosing: true,
    render: QuickLink,
    attributes: {
      title: { type: String },
      description: { type: String },
      icon: { type: String },
      href: { type: String },
    },
  },
  // Must render the same component as the `link` node in nodes.js: @markdoc/next.js
  // registers both under the component name "Link", so only one of them can take effect.
  link: {
    ...link,
    render: DocLink,
    attributes: {
      ...link.attributes,
      rel: {
        type: String,
      },
      target: {
        type: String,
      },
    },
  },
  screenshot: {
    render: Screenshot,
    attributes: {
      src: {
        type: String,
        required: true,
      },
      alt: {
        type: String,
        required: false,
        default: "screenshot",
      },
      caption: {
        type: String,
        required: false,
      },
      type: {
        type: String,
        required: false,
      },
    },
    // Adds the image's width and height, read from its file, so the browser keeps room for the
    // screenshot before it loads. Without them the page grows as images arrive, and a link to a
    // heading further down lands too high. Transforms run while the page is built, never in the
    // browser; the typeof check also keeps the file-reading code out of the browser bundle.
    transform(node, config) {
      let attributes = node.transformAttributes(config)
      let size =
        typeof window === "undefined" ? require("./image-size").readImageSize(attributes.src) : null
      return new Tag(this.render, { ...attributes, ...size })
    },
  },
  code: {
    render: CodeRef,
    description: "Syntax highlighting for code blocks.",
    attributes: {
      language: {
        type: String,
        required: true,
        description: "A language must be specified for the ref block.",
      },
      showLineNumbers: {
        type: Boolean,
        default: true,
        description: "Show line numbers in the code block.",
      },
    },
  },
  youtube: {
    render: YouTube,
    attributes: {
      src: {
        type: String,
        required: true,
      },
      title: {
        type: String,
        required: true,
      },
      width: {
        type: String,
        default: "50%",
      },
    },
  },
  callout: {
    render: Callout,
    children: ["paragraph", "tag", "list"],
    attributes: {
      type: {
        type: String,
        default: "warning",
        matches: ["warning"],
        errorLevel: "critical",
      },
    },
  },
  list: {
    attributes: {
      type: { type: String },
    },
    transform(node, config) {
      const children = node.transformChildren(config)
      if (children.length && children[0].name === "ul")
        children[0].attributes.type = node.attributes.type
      return children
    },
  },
  span: {
    attributes: {
      type: String,
    },
    render: ({ children, type }) => <span className={type}>{children}</span>,
  },
}

export default tags
