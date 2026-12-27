'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Building2, MapPin, Users, Globe2, CalendarDays, Target, Eye, Gem, TrendingUp, Check, BriefcaseBusiness, ArrowRight } from 'lucide-react'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'

const facts = [
  { icon: CalendarDays, title: 'Création', value: '2019' },
  { icon: MapPin, title: 'Siège', value: <>Abidjan,<br/>Côte d’Ivoire</> },
  { icon: Users, title: 'Cible', value: <>Particuliers,<br/>Professionnels,<br/>Entreprises</> },
  { icon: TrendingUp, title: 'Couverture', value: <>Côte d’Ivoire<br/>et Afrique</> },
]
const stats = [
  { icon: Users, value: '+10 000', label: 'Utilisateurs actifs' },
  { icon: BriefcaseBusiness, value: '+5 000', label: 'Annonces publiées' },
  { icon: Gem, value: '+300', label: 'Entreprises partenaires' },
  { icon: TrendingUp, value: '98 %', label: 'Satisfaction client' },
]
const values = ['Confiance et transparence','Innovation et performance','Proximité et écoute','Excellence du service','Impact socio-économique']
const reasons = ['Une plateforme simple, rapide et sécurisée','Une large gamme de services et d’opportunités','Un accompagnement personnalisé','Une forte visibilité pour vos annonces','Un réseau croissant de professionnels et d’entreprises']

export default function AboutPage() {
 return <main className="bks-site about-reference">
  <SiteHeader/>
  <section className="ar-hero">
   <Image src="/images/about-hero.jpg" alt="Bâtiment et équipe BKS ENTREPRISE" fill priority sizes="100vw"/>
   <div className="ar-hero-overlay"/>
   <div className="ar-gold-swoosh"/>
   <div className="ar-hero-copy"><span>BKS ENTREPRISE</span><h1>À propos de<br/><strong>BKS ENTREPRISE</strong></h1><p>Une plateforme multiservices au service des particuliers,<br/>des professionnels et des entreprises.</p></div>
  </section>
  <div className="ar-breadcrumb"><Link href="/">⌂　Accueil</Link><span>›</span><b>À propos</b></div>
  <div className="ar-container">
   <section className="ar-intro">
    <div className="ar-team-photo"><Image src="/images/about-team.jpg" alt="L’équipe professionnelle de BKS ENTREPRISE" fill sizes="(max-width: 760px) 100vw, 43vw"/></div>
    <div className="ar-intro-copy">
     <h2>Qui sommes-nous ?</h2><i className="ar-underline"/>
     <p><b>BKS ENTREPRISE</b> est une plateforme multiservices innovante qui facilite la mise en relation entre particuliers, professionnels et entreprises.</p>
     <p>Nous offrons un espace unique pour publier des annonces, recruter des talents, proposer ou trouver des biens immobiliers, des véhicules, des services bureautiques et bien plus encore, en Côte d’Ivoire et en Afrique.</p>
     <div className="ar-facts">{facts.map(({icon:Icon,title,value})=><div className="ar-fact" key={title}><Icon/><b>{title}</b><span>{value}</span></div>)}</div>
    </div>
   </section>
   <section className="ar-pillars">
    <article className="ar-pillar ar-mission"><Target/><div><h3>Notre mission</h3><p>Faciliter l’accès aux opportunités, aux services et aux ressources pour dynamiser l’emploi, l’entrepreneuriat et les échanges économiques.</p></div></article>
    <article className="ar-pillar ar-vision"><Eye/><div><h3>Notre vision</h3><p>Devenir la plateforme de référence en Afrique pour la mise en relation et les services numériques aux particuliers et aux entreprises.</p></div></article>
    <article className="ar-pillar ar-values"><Gem/><div><h3>Nos valeurs</h3><ul>{values.map(v=><li key={v}><Check/>{v}</li>)}</ul></div></article>
   </section>
   <section className="ar-stats">
    <div className="ar-section-heading"><h2>BKS ENTREPRISE en chiffres</h2><i className="ar-underline"/></div>
    <div className="ar-stats-grid">{stats.map(({icon:Icon,value,label})=><div className="ar-stat" key={label}><Icon/><div><b>{value}</b><span>{label}</span></div></div>)}</div>
   </section>
   <section className="ar-why">
    <div className="ar-why-copy"><div className="ar-section-heading"><h2>Pourquoi choisir BKS ENTREPRISE ?</h2><i className="ar-underline"/></div><ul>{reasons.map(r=><li key={r}><Check/>{r}</li>)}</ul></div>
    <div className="ar-laptop-photo"><Image src="/images/about-activity-office.jpg" alt="Environnement professionnel et outils de travail" fill sizes="(max-width: 760px) 100vw, 52vw"/></div>
   </section>
  </div>
  <SiteFooter/>
 </main>
}
