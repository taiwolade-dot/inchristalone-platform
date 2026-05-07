// src/hooks/useAuth.js
import { useState, useEffect, createContext, useContext } from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  sendPasswordResetEmail,
} from 'firebase/auth'
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db, provider } from '../lib/firebase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]               = useState(null)
  const [profile, setProfile]         = useState(null)
  const [loading, setLoading]         = useState(true)
  const [subscription, setSubscription] = useState(null)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u)
      if (u) {
        const snap = await getDoc(doc(db, 'users', u.uid))
        if (snap.exists()) {
          const data = snap.data()
          setProfile(data)
          setSubscription(data.subscription || 'free')
        } else {
          // New user — create profile
          const newProfile = {
            uid: u.uid,
            email: u.email,
            displayName: u.displayName || '',
            subscription: 'free',
            favourites: [],
            promptsUsed: 0,
            createdAt: serverTimestamp(),
          }
          await setDoc(doc(db, 'users', u.uid), newProfile)
          setProfile(newProfile)
          setSubscription('free')
        }
      } else {
        setProfile(null)
        setSubscription(null)
      }
      setLoading(false)
    })
    return unsub
  }, [])

  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password)

  const register = (email, password) =>
    createUserWithEmailAndPassword(auth, email, password)

  const loginWithGoogle = () => signInWithPopup(auth, provider)

  const logout = () => signOut(auth)

  const resetPassword = (email) => sendPasswordResetEmail(auth, email)

  const isPremium = subscription === 'premium' || subscription === 'admin'
  const isAdmin   = subscription === 'admin' || profile?.email === 'admin@inchristalone.com'

  return (
    <AuthContext.Provider value={{
      user, profile, loading,
      subscription, isPremium, isAdmin,
      login, register, loginWithGoogle, logout, resetPassword,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
