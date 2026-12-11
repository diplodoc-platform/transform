# Inline SVG accessibility

When an SVG image is inlined into the resulting HTML, the transform adds
accessibility attributes to it, so screen readers can announce the image.

There are two ways to inline an SVG:

- In Markdown, with the `inline` attribute:

  ```md
  ![icon with a book image](_images/book.svg){inline=true}
  ```

- From the CLI, with the `diplodoc:svg` marker:

  ```md
  <!-- diplodoc:svg ![icon with a book image](_images/book.svg) -->
  ```

In both cases the SVG is embedded into the page and gets an accessible name:

```html
<svg role="img"><title>icon with a book image</title>...</svg>
```

## How the accessible name is chosen

The `<title>` element of the inlined SVG is taken from, in order of priority:

1. An explicit title, for example `![book](_images/book.svg "My book"){inline=true}`.
2. The image alt text, for example `![icon with a book image](_images/book.svg){inline=true}`.

The title text is escaped before it is inserted into the SVG.

## When nothing is added

- If the SVG already contains a `<title>` element, it is kept as is and no
  second `<title>` is added.
- If the SVG already has a `role` attribute, it is kept as is.
- If there is no accessible name at all (no title and an empty alt text), no
  `role` attribute and no `<title>` element are added.
