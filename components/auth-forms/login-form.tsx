"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/context/auth-context"
import { LoadingSpinner } from "@/components/loading-spinner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      if (!email.trim() || !password.trim()) {
        throw new Error("Please fill in all fields")
      }

      const trimmedEmail = email.trim()
      const trimmedPassword = password.trim()

      console.log("[v0] Login attempt with:", { email: trimmedEmail, password: trimmedPassword })

      await login(trimmedEmail, trimmedPassword)
      router.push("/products")
    } catch (err) {
      console.log("[v0] Login error:", err)
      setError(err instanceof Error ? err.message : "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">Welcome Back</h1>
        <p className="text-sm md:text-base text-neutral-600">Sign in to your WearMart account to manage products</p>
      </div>

      {/* Form Fields */}
      <div className="space-y-4">
        {/* Email */}
        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-medium text-foreground">
            Email Address
          </label>
          <div className="relative">
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="h-11 border-neutral-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label htmlFor="password" className="block text-sm font-medium text-foreground">
            Password
          </label>
          <div className="relative">
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              className="h-11 border-neutral-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700">
          <p className="font-medium">Error</p>
          <p>{error}</p>
        </div>
      )}

      {/* Sign In Button */}
      <Button
        type="submit"
        disabled={loading}
        className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
      >
        {loading ? (
          <div className="flex items-center gap-2">
            <LoadingSpinner size="sm" />
            <span>Signing in...</span>
          </div>
        ) : (
          "Sign In"
        )}
      </Button>

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-neutral-300"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-neutral-600">Don't have an account?</span>
        </div>
      </div>

      {/* Sign Up Link */}
      <Link
        href="/signup"
        className="block w-full text-center py-2.5 px-4 border-2 border-neutral-300 hover:border-blue-600 text-neutral-700 hover:text-blue-600 font-medium rounded-lg transition-colors"
      >
        Create Account
      </Link>

      {/* Demo Credentials */}
      <div className="rounded-lg bg-blue-50 border border-blue-200 p-4 space-y-2 text-sm">
        <p className="font-semibold text-blue-900">Demo Credentials</p>
        <div className="space-y-1 text-blue-800">
          <p>
            Email: <span className="font-mono">demo@WearMart.com</span>
          </p>
          <p>
            Password: <span className="font-mono">demo123</span>
          </p>
        </div>
      </div>
    </form>
  )
}
