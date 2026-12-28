# Data fetching

- Server Components fetch their own data with an `async` function and pass it
  down as props.
- Fetch on the client only when data changes after interaction. Put it in a
  `use...` hook with SWR, never in `useEffect` for initial data.
- Mutations go through Server Actions. Revalidate with `revalidatePath` or
  `revalidateTag`.
- Stable query keys from ids, never rebuilt each render.
- Type and validate data that enters the app. Never trust an API or database
  result.
- While loading, show a skeleton; on error, show a retry action.