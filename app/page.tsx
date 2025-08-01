"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, Instagram } from "lucide-react"

export default function InstagramLogin() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate loading
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Starry night background */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-black to-purple-900/80"></div>
        <div className="absolute top-0 left-0 w-full h-full instagram-pattern animate-star-twinkle"></div>
      </div>

      {/* Subtle animated background elements - reduced intensity */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-60 h-60 bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-full blur-3xl animate-pulse animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-60 h-60 bg-gradient-to-tr from-blue-600/10 to-purple-600/10 rounded-full blur-3xl animate-pulse delay-1000 animate-float"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-pink-600/5 to-orange-600/5 rounded-full blur-3xl animate-pulse delay-500 animate-float"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Main container with glass effect */}
        <div className="bg-gray-900/80 backdrop-blur-xl border border-gray-800/50 rounded-2xl p-8 shadow-2xl transform transition-all duration-700 hover:scale-[1.02] hover:shadow-purple-500/10 animate-float">
          {/* Instagram Logo */}
          <div className="text-center mb-8 transform transition-all duration-500 hover:scale-105 animate-float">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl mb-4 shadow-lg animate-pulse">
              <Instagram className="w-8 h-8 text-white animate-bounce" />
            </div>
            <h1 className="text-3xl font-light text-white tracking-wide gradient-text animate-pulse">Instagram</h1>
            <p className="text-gray-400 text-sm mt-2 animate-fade-in">Sign in to your account</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              {/* Username Field */}
              <div className="relative group">
                <Label htmlFor="username" className="text-gray-300 text-sm font-medium">
                  Username or Email
                </Label>
                <Input
                  id="username"
                  type="text"
                  value={formData.username}
                  onChange={(e) => handleInputChange("username", e.target.value)}
                  className="mt-2 bg-gray-800/50 border-gray-700 text-white placeholder-gray-500 rounded-xl h-12 transition-all duration-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:bg-gray-800/70"
                  placeholder="Enter your username or email"
                  required
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>

              {/* Password Field */}
              <div className="relative group">
                <Label htmlFor="password" className="text-gray-300 text-sm font-medium">
                  Password
                </Label>
                <div className="relative mt-2">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    className="bg-gray-800/50 border-gray-700 text-white placeholder-gray-500 rounded-xl h-12 pr-12 transition-all duration-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:bg-gray-800/70"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>

            {/* Remember me and Forgot password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-gray-300 cursor-pointer group">
                <input
                  type="checkbox"
                  className="mr-2 rounded border-gray-600 bg-gray-800 text-purple-600 focus:ring-purple-500 focus:ring-offset-0 transition-all duration-200"
                />
                <span className="group-hover:text-white transition-colors duration-200">Remember me</span>
              </label>
              <a
                href="#"
                className="text-purple-400 hover:text-purple-300 transition-colors duration-200 hover:underline"
              >
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium py-3 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                  Signing in...
                </div>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="my-8 flex items-center">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>
            <span className="px-4 text-gray-500 text-sm">OR</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>
          </div>

          {/* Social Login */}
          <Button
            variant="outline"
            className="w-full border-gray-700 bg-gray-800/30 text-white hover:bg-gray-800/50 hover:border-gray-600 rounded-xl py-3 transition-all duration-300 transform hover:scale-[1.02] group"
          >
            <svg
              className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:scale-110"
              viewBox="0 0 24 24"
              fill="#1877F2"
            >
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            Continue with Facebook
          </Button>

          {/* Sign up link */}
          <div className="text-center mt-8 text-gray-400">
            Don't have an account?{" "}
            <a
              href="#"
              className="text-purple-400 hover:text-purple-300 transition-colors duration-200 hover:underline font-medium"
            >
              Sign up
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-600 text-xs">
          <p className="animate-pulse">© 2024 Instagram Clone - Ahmed Reda Elwan. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}
