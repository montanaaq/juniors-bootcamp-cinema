'use client'

import type { ActiveTheme, Theme } from './ThemeContext'
import type { ReactNode } from 'react'

import { THEME_STORAGE_KEY } from '@/constants'
import { setCookie, usePreferredColorScheme } from '@siberiacancode/reactuse'
import { useLayoutEffect, useMemo, useState } from 'react'

import { ThemeContext } from './ThemeContext'
export interface ThemeProviderProps {
  children: ReactNode
  initialTheme: Theme
}

export const ThemeProvider = ({ children, initialTheme }: ThemeProviderProps) => {
  const colorScheme = usePreferredColorScheme()

  const [theme, setTheme] = useState<Theme>(initialTheme)

  const activeTheme: ActiveTheme =
    theme === 'system' ? (colorScheme === 'dark' ? 'dark' : 'light') : theme

  useLayoutEffect(() => {
    const root = document.documentElement

    setCookie(THEME_STORAGE_KEY, theme, { path: '/' })

    root.classList.remove('light', 'dark')
    root.classList.add(activeTheme)
  }, [theme, activeTheme])

  const animate = async (x: number, y: number, theme: Theme) => {
    if (!document.startViewTransition) {
      setTheme(theme)
      return
    }

    const radius = Math.hypot(window.innerWidth, window.innerHeight)

    await document.startViewTransition(() => {
      setTheme(theme)
    }).ready

    document.documentElement.animate(
      {
        clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`]
      },
      {
        duration: 700,
        easing: 'ease-in-out',
        pseudoElement: '::view-transition-new(root)'
      }
    )
  }

  const value = useMemo(
    () => ({ theme, value: activeTheme, set: setTheme, animate }),
    [theme, activeTheme]
  )

  return <ThemeContext value={value}>{children}</ThemeContext>
}
