"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@app/context/AuthContext"
import { AuthForm } from "@components/AuthForm"
import { Spinner } from "@components/ui/Spinner"
import { useRouter } from "next/navigation"

export default function Login() {
  const { signInWithGoogle, signInWithEmail, registerWithEmail, user, loading } = useAuth()
  const [isRegistering, setIsRegistering] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  // Redirect if already logged in
  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard")
    }
  }, [user, loading, router])

  const handleAuth = async (email: string, password: string) => {
    setError(null)
    setIsLoading(true)

    try {
      if (isRegistering) {
        await registerWithEmail(email, password)
      } else {
        await signInWithEmail(email, password)
      }
    } catch (err: any) {
      console.error("Auth error:", err)
      setError(err.message || "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setError(null)
    setIsLoading(true)

    try {
      await signInWithGoogle()
    } catch (err: any) {
      console.error("Google sign in error:", err)
      setError(err.message || "Failed to sign in with Google")
    } finally {
      setIsLoading(false)
    }
  }

  // Show loading while checking auth state
  if (loading) {
    return (
      <Spinner />
    )
  }

  // Don't render if user is already logged in (will redirect)
  if (user) {
    return null
  }

  return (
    <AuthForm
      onSubmit={handleAuth}
      onGoogleSignIn={handleGoogleSignIn}
      isRegistering={isRegistering}
      toggleMode={() => {
        setError(null)
        setIsRegistering(!isRegistering)
      }}
      error={error}
    />
  )
}