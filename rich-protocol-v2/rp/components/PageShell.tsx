import { type ReactNode } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

interface PageShellProps {
  children: ReactNode
}

export default function PageShell({ children }: PageShellProps) {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Nav />
      <main className="flex-1 pt-14">
        {children}
      </main>
      <Footer />
    </div>
  )
}
