# Animation and performance

- Animate only `transform` and `opacity`. No `transition: all`.
- Respect `prefers-reduced-motion`.
- Lazy-load heavy 3D code with `dynamic()`. Use `next/image` for images.
- Show a skeleton while loading, not a spinner.