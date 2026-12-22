import React from 'react'
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { CinematicHeader } from '../header/redesign/CinematicHeader'
import { ThemeProvider } from '../../context/ThemeContext'

const renderHeader = () =>
  render(
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ThemeProvider>
        <CinematicHeader />
      </ThemeProvider>
    </BrowserRouter>
  )

describe('CinematicHeader', () => {
  test('renders logo and navigation links', () => {
    renderHeader()

    expect(screen.getAllByRole('link', { name: 'Home' })).toHaveLength(2)
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    const expected = [
      ['About', '/about'],
      ['Work', '/work'],
      ['Services', '/services'],
      ['Articles', '/articles'],
      ['Contact', '/contact'],
    ]
    for (const [name, href] of expected) {
      expect(within(nav).getByRole('link', { name })).toHaveAttribute('href', href)
    }
  })

  test('toggles theme when theme button is clicked', () => {
    renderHeader()

    fireEvent.click(screen.getByLabelText('Switch to dark mode'))

    expect(screen.getByLabelText('Switch to light mode')).toBeInTheDocument()
    expect(document.documentElement).toHaveClass('dark')
  })

  test('opens the mobile menu when the menu button is clicked', () => {
    renderHeader()

    const menuButton = screen.getByRole('button', { name: 'Open menu' })
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(menuButton)

    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('dialog', { name: 'Site navigation' })).toBeInTheDocument()
  })

  test('closes the mobile menu when a link is followed', async () => {
    renderHeader()

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    const drawer = screen.getByRole('dialog', { name: 'Site navigation' })
    fireEvent.click(within(drawer).getByRole('link', { name: 'About' }))

    expect(window.location.pathname).toBe('/about')
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Site navigation' })).not.toBeInTheDocument()
    })
  })

  test('offers the resume download', () => {
    renderHeader()

    expect(screen.getByTitle('Download Resume')).toHaveAttribute(
      'href',
      '/Himanshu_Salunke_Resume.pdf'
    )
  })
})
