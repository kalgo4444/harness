# Styling

- Tailwind first. Use tokens from `globals.css`. No hex colors or arbitrary
  values like `w-[13px]`.
- Conditional classes with `cn()`. Never build class names dynamically.
- Desktop-first. Touch targets at least 44px.