import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = { title: 'BKS ENTREPRISE | Votre partenaire multiservices', description: 'Immobilier, automobile, emploi et services professionnels.' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>
}
