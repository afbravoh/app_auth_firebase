"use client"

import { useAuth } from "@app/context/AuthContext"
import { Button } from "@components/ui/Button"
import { useRouter } from "next/navigation"

export function Header() {
  const { logOut, user } = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    try {
      console.log("Header: Attempting to log out...")
      await logOut()
      console.log("Header: Logout successful")
    } catch (error) {
      console.error("Header: Logout failed:", error)
      // Force redirect even if logout fails
      router.push("/login")
    }
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header__wrapper">
          <div className="header__logo">
            <img className="header__logo-icon" src="/assets/logo.svg" alt="Charts Dashboard Logo" />
          </div>
          <div className="header__actions">
            <a href="/dashboard" className="header__link">
              Dashboard
            </a>
            <a href="/admin" className="header__link">
              Admin
            </a>
            {user && (
              <Button onClick={handleLogout} variant="outline" className="header__logout bg-transparent">
                Log out
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}