# JavaScript Notes

JavaScript is the language used to add behavior to web pages and React apps. These are some useful building blocks:

- **`const` and `let`** store values. Prefer `const`; use `let` when you need to reassign a variable.
- **Arrays and objects** group data. Arrays hold lists; objects hold related named values.
- **Functions** package steps you can reuse. Arrow functions are a short, common way to write them.
- **Array methods** help work with lists: `filter` keeps matching items, and `map` transforms each item.
- **Destructuring** pulls values out of objects or arrays.
- **Template strings** use backticks to insert values with `${...}`.
- **React state** stores values that can change on screen. Update state with its setter, not by changing it directly.

## One example

This React example combines state, an input event, filtering, object destructuring, and rendering a list:

```jsx
import { useState } from 'react'

function MovieSearch({ movies }) {
  const [query, setQuery] = useState('')
  const results = movies.filter((movie) =>
    movie.title.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <>
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
      {results.map(({ title }) => <p key={title}>{title}</p>)}
    </>
  )
}
```

## How they work together

The input event updates React state. React uses the new query to filter the movie array, then `map` renders the matching titles. Destructuring keeps the render code concise. This same pattern works for search boxes, category filters, and other lists.
