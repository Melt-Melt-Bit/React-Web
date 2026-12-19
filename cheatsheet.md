# JavaScript Cheat Sheet

Quick reminders for common JavaScript and React patterns:

- `const value = ...` — declare a value you will not reassign.
- `let count = 0` — declare a value you will reassign.
- `items.filter((item) => condition)` — keep matching items.
- `items.map((item) => ...)` — turn each item into something else, such as JSX.
- `const { title } = movie` — get a named value from an object.
- `` `Hello, ${name}` `` — insert a value into a string.
- `const [value, setValue] = useState(initialValue)` — store a value that affects a React component's display.
- `onClick={() => doSomething()}` — run a function when an element is clicked.

## One combined example

This small React component uses state, an event handler, `filter`, `map`, destructuring, and a template string together:

```jsx
import { useState } from 'react'

function MovieList({ movies }) {
  const [query, setQuery] = useState('')
  const matches = movies.filter(({ title }) =>
    title.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search movies"
      />
      {matches.map(({ title }) => (
        <p key={title}>{`Movie: ${title}`}</p>
      ))}
    </>
  )
}
```

**How they combine:** typing updates `query`; `filter` finds matching movies; `map` turns each match into a paragraph; destructuring extracts each title; the template string formats the displayed text.
