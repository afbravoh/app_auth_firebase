"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "./ui/Input"
import { Button } from "./ui/Button"

interface AuthFormProps {
  onSubmit: (email: string, password: string) => Promise<void>
  onGoogleSignIn: () => Promise<void>
  isRegistering: boolean
  toggleMode: () => void
  error: string | null
}

export function AuthForm({ onSubmit, onGoogleSignIn, isRegistering, toggleMode, error }: AuthFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(email, password)
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-container__header">
          <div className="auth-container__logo">
            <img className="auth-container__logo-icon" src="/assets/logo.svg" alt="Charts Dashboard Logo" />
          </div>
          <h1 className="auth-container__title">{isRegistering ? "Create Account" : "Welcome Back"}</h1>
          <p className="auth-container__subtitle">
            {isRegistering ? "Sign up to get started with your dashboard" : "Sign in to access your dashboard"}
          </p>
        </div>

        <form className="auth-container__form" onSubmit={handleSubmit}>
          <div className="auth-container__field">
            <Input
              id="email"
              label="Email Address"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>

          <div className="auth-container__field">
            <Input
              id="password"
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {!isRegistering && (
            <div className="auth-container__forgot">
              <button type="button" className="auth-container__forgot-link">
                Forgot password?
              </button>
            </div>
          )}

          <Button type="submit" className="button--center">
            {isRegistering ? "Create Account" : "Sign In"}
          </Button>
        </form>

        {error && (
          <div className="auth-container__error">
            <span className="auth-container__error-icon">⚠️</span>
            {error}
          </div>
        )}

        <div className="auth-container__divider">
          <span className="auth-container__divider-text">or continue with</span>
        </div>

        <Button onClick={onGoogleSignIn} className="button--google">
          <svg className="auth-container__google-icon" width="20" height="20" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Continue with Google
        </Button>

        <div className="auth-container__toggle">
          <span className="auth-container__toggle-text">
            {isRegistering ? "Already have an account?" : "Don't have an account?"}
          </span>
          <Button onClick={toggleMode}>
            {isRegistering ? "Sign In" : "Sign Up"}
          </Button>
        </div>
      </div>
    </div>
  )
}
