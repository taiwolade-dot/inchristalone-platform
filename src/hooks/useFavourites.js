// src/hooks/useFavourites.js
import { useState, useEffect } from 'react'

export function useFavourites() {
  const [favourites, setFavourites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ica_favourites') || '[]')
    } catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem('ica_favourites', JSON.stringify(favourites))
  }, [favourites])

  const toggle = (id) =>
    setFavourites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    )

  const isFav = (id) => favourites.includes(id)

  return { favourites, toggle, isFav }
}

// src/hooks/useLocalStorage.js — general key-value store
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const v = localStorage.getItem(key)
      return v ? JSON.parse(v) : initial
    } catch { return initial }
  })

  const set = (v) => {
    setValue(v)
    localStorage.setItem(key, JSON.stringify(v))
  }

  return [value, set]
}
