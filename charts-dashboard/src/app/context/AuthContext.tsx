"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import {
  type User,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth"
import { auth } from "@app/lib/firebase"
import { useRouter } from "next/navigation"

interface AuthContextType {
  user: User | null
  loading: boolean
  signInWithGoogle: () => Promise<void>
  signInWithEmail: (email: string, password: string) => Promise<void>
  registerWithEmail: (email: string, password: string) => Promise<void>
  logOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

interface AuthProviderProps {
  children: React.ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log("Auth state changed:", user?.email || "No user")
      setUser(user)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const signInWithGoogle = async () => {
    try {
      console.log("Starting Google sign in...")
      const provider = new GoogleAuthProvider()
      provider.addScope("email")
      provider.addScope("profile")
      const result = await signInWithPopup(auth, provider)
      console.log("Google sign in successful:", result.user.email)
      router.push("/dashboard")
    } catch (error: any) {
      console.error("Google sign in error:", error)
      if (error.code === "auth/popup-closed-by-user") {
        throw new Error("Sign in was cancelled")
      } else if (error.code === "auth/popup-blocked") {
        throw new Error("Popup was blocked by browser")
      } else {
        throw new Error(error.message || "Failed to sign in with Google")
      }
    }
  }

  const signInWithEmail = async (email: string, password: string) => {
    try {
      console.log("Starting email sign in...")
      const result = await signInWithEmailAndPassword(auth, email, password)
      console.log("Email sign in successful:", result.user.email)
      router.push("/dashboard")
    } catch (error: any) {
      console.error("Email sign in error:", error)
      throw new Error(error.message || "Failed to sign in")
    }
  }

  const registerWithEmail = async (email: string, password: string) => {
    try {
      console.log("Starting email registration...")
      const result = await createUserWithEmailAndPassword(auth, email, password)
      console.log("Email registration successful:", result.user.email)
      router.push("/dashboard")
    } catch (error: any) {
      console.error("Email registration error:", error)
      throw new Error(error.message || "Failed to register")
    }
  }

  const logOut = async () => {
    try {
      console.log("AuthContext: Starting logout process...")

      // Sign out from Firebase
      await signOut(auth)
      console.log("AuthContext: Firebase signOut completed")

      // Clear user state immediately
      setUser(null)

      // Force redirect to login page
      window.location.href = "/login"
      console.log("AuthContext: Redirected to login")
    } catch (error: any) {
      console.error("AuthContext: Logout error:", error)
      // Even if there's an error, try to clear state and redirect
      setUser(null)
      window.location.href = "/login"
      throw error
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signInWithGoogle,
        signInWithEmail,
        registerWithEmail,
        logOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}