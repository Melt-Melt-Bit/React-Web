import { createClient } from '@supabase/supabase-js'

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
  import.meta.env.VITE_SUPABASE_ANON_KEY

// These public browser credentials connect the app to Supabase; never put a service-role key here.
const supabase =
  supabaseUrl && supabaseKey
    ? createClient(supabaseUrl, supabaseKey)
    : null

export async function fetchMovies() {
  if (!supabase) {
    throw new Error(
      'Supabase is not configured. Copy .env.example to .env and add your project URL and public key.',
    )
  }

  const { data, error } = await supabase
    .from('movies')
    .select('id, title, category, rating, poster_url, description')
    .order('title')

  if (error) {
    throw new Error(`Could not load titles from Supabase: ${error.message}`)
  }

  return data.map((movie) => ({
    ...movie,
    poster: movie.poster_url,
  }))
}
