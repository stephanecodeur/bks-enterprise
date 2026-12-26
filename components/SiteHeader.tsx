'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Users, Building2, CarFront, BriefcaseBusiness, Palette, Printer, Mail, UserRound, ChevronDown, Search, Phone, MapPin, Facebook, Linkedin, Youtube, Menu } from 'lucide-react'

const nav = [
  { label: 'Accueil', href: '/', icon: Home },
  { label: 'À propos', href: '/a-propos', icon: Users },
  { label: 'Immobilier', href: '/immobilier', icon: Building2, drop: true },
  { label: 'Automobile', href: '/automobile', icon: CarFront, drop: true },
  { label: 'Placement de personnel', href: '/placement-personnel', icon: Users, drop: true },
  { label: "Offres d’emploi", href: '/offres-emploi', icon: BriefcaseBusiness, drop: true },
  { label: 'Services', href: '/services', icon: Palette, drop: true },
  { label: 'Bureautique', href: '/bureautique', icon: Printer, drop: true },
  { label: 'Contact', href: '/contact', icon: Mail },
]
export default function SiteHeader() {
 const pathname = usePathname()
 return <>
  <div className="bks-topline"><div className="bks-top-contact"><span><Phone size={12}/> +225 07 07 55 71 73</span><span><Mail size={12}/> contact@bksentreprise.com</span><span><MapPin size={12}/> Abidjan, Côte d’Ivoire</span></div><div className="bks-top-social"><b>Suivez-nous :</b><Facebook/><Linkedin/><Youtube/><span className="wa">◉</span><span className="bks-lang">🇫🇷 FR</span><span className="bks-lang">🇬🇧 EN</span></div></div>
  <header className="bks-mainhead"><Link href="/" className="bks-logo"><Image src="/images/logo.jpg" alt="BKS Entreprise" fill priority sizes="310px" className="object-contain"/></Link><div className="bks-motto">Construire · Accompagner · Réussir</div><form className="bks-search" action="/recherche"><input name="q" placeholder="Rechercher un bien, un véhicule, un service..."/><button aria-label="Rechercher"><Search size={20}/></button></form></header>
  <nav className="bks-nav"><div className="bks-nav-mobile"><Menu size={18}/> Menu</div><div className="bks-navlinks">{nav.map(({label,href,icon:Icon,drop})=><Link key={label} href={href} className={pathname===href || (href==='/'&&pathname==='/')?'selected':''}><Icon size={16}/>{label}{drop&&<ChevronDown size={12}/>}</Link>)}</div><Link href="/connexion" className="bks-login"><UserRound size={17}/> Connexion</Link></nav>
 </>
}
