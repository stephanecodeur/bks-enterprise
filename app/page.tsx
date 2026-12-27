'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import { Search, UserRound, UserPlus, ChevronDown, Menu, ShieldCheck, Zap, Users, Headphones, House, CarFront, BriefcaseBusiness, Monitor, Building2, LayoutGrid, Heart, MapPin, ArrowRight, Plus, Facebook, Linkedin, Instagram, Youtube, Phone, Mail, Globe, ChevronLeft, ChevronRight, X } from 'lucide-react'

const slides = [
  { tag: 'BKS ENTREPRISE', title: <>Votre plateforme<br/>multi-services<br/><em>de confiance</em></>, text: 'Annonces · Immobilier · Automobile · Emploi · Services bureautiques · Recrutement · Mise en relation', image: '/images/bks-home-hero.png', primary: 'Explorer les annonces', href: '/annonces', secondary: 'Découvrir nos services' },
  { tag: 'IMMOBILIER', title: <>Trouvez votre futur<br/>chez-vous en toute<br/><em>confiance</em></>, text: 'Maisons, villas, terrains et bureaux : découvrez les opportunités immobilières.', image: '/images/carousel-immobilier.webp', primary: 'Explorer l’immobilier', href: '/annonces/1', secondary: 'Découvrir nos services' },
  { tag: 'EMPLOI & ENTREPRISES', title: <>Les talents et les entreprises<br/>se rencontrent pour<br/><em>réussir ensemble</em></>, text: 'Recrutement, placement de personnel et services professionnels : créez de nouvelles opportunités.', image: '/images/carousel-equipe.webp', primary: 'Voir les annonces', href: '/annonces', secondary: 'Découvrir nos services' },
]
const categories = [
  { title: 'Immobilier', desc: 'Maisons, terrains, bureaux', href: '/immobilier', Icon: House },
  { title: 'Automobile', desc: 'Véhicules & occasions', href: '/annonces/2', Icon: CarFront },
  { title: 'Emploi', desc: 'Offres et candidatures', href: '/annonces/3', Icon: BriefcaseBusiness },
  { title: 'Placement personnel', desc: 'Recrutement & personnel', href: '/annonces/4', Icon: Users },
  { title: 'Bureautique', desc: 'Traitement, impression', href: '/bureautique', Icon: Monitor },
  { title: 'Entreprises', desc: 'Services & partenariats', href: '/services', Icon: Building2 },
  { title: 'Toutes les catégories', desc: 'Voir toutes les annonces', href: '/annonces', Icon: LayoutGrid },
]
const listings = [
  { label: 'À louer', title: 'Villa moderne 4 pièces – Cocody', location: 'Cocody, Abidjan', price: '650 000 FCFA / mois', img: '/images/real-estate-villa.png', href: '/immobilier' },
  { label: 'À vendre', title: 'Toyota Prado TX – 2023', location: 'Abidjan, Zone 4', price: '27 500 000 FCFA', img: '/images/auto-rav4.webp', href: '/automobile' },
  { label: 'Emploi', title: 'Responsable Commercial (H/F)', location: 'Abidjan', price: 'À négocier', img: '/images/about-activity-jobs.jpg', href: '/offres-emploi' },
  { label: 'Placement', title: 'Employée de maison expérimentée', location: 'Abidjan', price: '120 000 FCFA / mois', img: '/images/placement-team.png', href: '/placement-personnel' },
]
function HomeHeader() {
 const [open,setOpen]=useState(false)
 return <header className="hm-header"><Link href="/" className="hm-logo-mark"><span className="hm-logo-swoosh"/><strong>BKS</strong><small>ENTREPRISE</small></Link><span className="hm-header-separator"/><button className="hm-mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Ouvrir le menu">{open?<X/>:<Menu/>}</button><nav className={open?'hm-nav open':'hm-nav'}><Link className="active" href="/">Accueil</Link><Link href="/a-propos">À propos</Link><Link href="/services">Annonces <ChevronDown size={14}/></Link><Link href="/services">Services <ChevronDown size={14}/></Link><Link href="/bureautique">Bureautique <ChevronDown size={14}/></Link><Link href="/contact">Contact</Link></nav><button className="hm-search" aria-label="Rechercher"><Search size={20}/></button><Link href="/connexion" className="hm-login"><UserRound size={16}/> Connexion</Link><Link href="/connexion" className="hm-register"><UserPlus size={16}/> S’inscrire</Link></header>
}
function Hero() {
 const [active,setActive]=useState(0)
 const safeSlides = slides.filter((slide): slide is NonNullable<typeof slide> => Boolean(slide && slide.tag && slide.image))
 const currentIndex = safeSlides.length ? active % safeSlides.length : 0
 const s = safeSlides[currentIndex] ?? safeSlides[0]
 useEffect(()=>{
   if (safeSlides.length < 2) return
   const timer=window.setInterval(()=>setActive(v=>(v+1)%safeSlides.length),7000)
   return ()=>window.clearInterval(timer)
 },[safeSlides.length])
 if (!s) return <section className="hm-hero" aria-label="Présentation BKS ENTREPRISE" />
 return <section className="hm-hero">
   <div className="hm-hero-photo">{safeSlides.map((slide,i)=><div key={`${slide.tag}-${i}`} className={i===currentIndex?'visible':''}><Image src={slide.image} alt="" fill priority={i===0} sizes="100vw"/></div>)}</div>
   <div className="hm-hero-shade"/>
   <div className="hm-hero-content" key={currentIndex}>
     <span className="hm-hero-tag">{s.tag}</span><h1>{s.title}</h1><p>{s.text}</p>
     <div className="hm-hero-actions"><Link href={s.href} className="hm-btn-gold"><Search size={18}/>{s.primary}</Link><Link href="/services" className="hm-btn-outline">{s.secondary}</Link></div>
   </div>
   <div className="hm-dots">{safeSlides.map((slide,i)=><button key={`${slide.tag}-${i}`} aria-label={`Diapositive ${i+1}`} onClick={()=>setActive(i)} className={i===currentIndex?'selected':''}/>)}</div>
 </section>
}
function Trust(){const items=[{Icon:ShieldCheck,title:'Plateforme sécurisée',desc:'Vos données sont protégées'},{Icon:Zap,title:'Annonces vérifiées',desc:'Des offres fiables et actualisées'},{Icon:Users,title:'Large audience',desc:'Entreprises, particuliers et pros'},{Icon:Headphones,title:'Assistance réactive',desc:'Un support à votre écoute'}];return <div className="hm-trust">{items.map(({Icon,title,desc})=><div key={title}><Icon/><section><b>{title}</b><span>{desc}</span></section></div>)}</div>}
function HomeFooter(){return <footer className="hm-footer"><div className="hm-footer-main"><div className="hm-footer-brand"><Link href="/" className="hm-footer-logo"><strong>BKS</strong><small>ENTREPRISE</small></Link><p>BKS ENTREPRISE est une plateforme multiservices qui facilite la mise en relation entre particuliers, professionnels et entreprises en Côte d’Ivoire.</p><div className="hm-social"><a aria-label="Facebook" href="#"><Facebook/></a><a aria-label="LinkedIn" href="#"><Linkedin/></a><a aria-label="Instagram" href="#"><Instagram/></a><a aria-label="YouTube" href="#"><Youtube/></a></div></div><div><h4>Liens rapides</h4><Link href="/">Accueil</Link><Link href="/a-propos">À propos</Link><Link href="/services">Nos services</Link><Link href="/contact">Contact</Link></div><div><h4>Catégories populaires</h4><Link href="/immobilier">Immobilier</Link><Link href="/automobile">Automobile</Link><Link href="/offres-emploi">Emploi</Link><Link href="/placement-personnel">Placement personnel</Link><Link href="/bureautique">Bureautique</Link></div><div><h4>Assistance</h4><Link href="/contact">Centre d’aide</Link><Link href="/contact">Conditions d’utilisation</Link><Link href="/contact">Politique de confidentialité</Link><Link href="/contact">FAQ</Link></div><div><h4>Contactez-nous</h4><span><MapPin/> Abidjan, Côte d’Ivoire</span><a href="tel:+2250707557173"><Phone/> +225 07 07 55 71 73</a><a href="mailto:contact@bksentreprise.com"><Mail/> contact@bksentreprise.com</a><span><Globe/> www.bksentreprise.com</span></div></div><div className="hm-footer-bottom"><span>© 2026 BKS ENTREPRISE. Tous droits réservés.</span><span className="hm-payments"><b>Moov Money</b><b>MTN MoMo</b><b>Orange Money</b><b>VISA</b><b>Mastercard</b></span></div></footer>}
export default function HomePage(){return <main className="hm-home"><SiteHeader/><Hero/><div className="hm-wrap"><Trust/><section className="hm-section hm-categories"><div className="hm-heading"><h2>Toutes les catégories</h2><i/></div><div className="hm-category-grid">{categories.map(({title,desc,href,Icon},i)=><Link href={href} className={i===0?'hm-category featured':'hm-category'} key={title}><Icon/><b>{title}</b><span>{desc}</span></Link>)}</div></section><section className="hm-section hm-listings" id="annonces"><div className="hm-heading hm-heading-row"><div><h2>Annonces à la une</h2><i/></div><Link href="/services">Voir toutes les annonces <ArrowRight size={17}/></Link></div><div className="hm-listing-grid">{listings.map((item)=><article className="hm-listing" key={item.label}><Link href={item.href} className="hm-listing-image"><Image src={item.img} alt={item.title} fill sizes="(max-width:700px) 90vw, 25vw"/><span>{item.label}</span></Link><button className="hm-fav" aria-label="Ajouter aux favoris"><Heart/></button><div className="hm-listing-info"><Link href={item.href} className="hm-listing-title">{item.title}</Link><span className="hm-location"><MapPin size={14}/>{item.location}</span><div><b>{item.price}</b><Link href={item.href} aria-label="Voir les détails"><ArrowRight/></Link></div></div></article>)}</div></section><section className="hm-business-banner"><div className="hm-banner-photo"><Image src="/images/about-skyline.jpg" alt="Immeuble BKS Entreprise" fill sizes="35vw"/></div><div><h2>Vous êtes une entreprise ?</h2><p>Publiez vos offres, recrutez vos talents et boostez votre visibilité sur BKS ENTREPRISE.</p></div><Link href="/contact"><Plus/> Publier une annonce</Link></section><section className="hm-benefits"><div><Users/><b>+10 000</b><span>Utilisateurs actifs</span></div><div><Zap/><b>+5 000</b><span>Annonces publiées</span></div><div><HandshakeIcon/><b>+300</b><span>Entreprises partenaires</span></div><div><ShieldCheck/><b>98 %</b><span>Satisfaction client</span></div></section></div><SiteFooter/></main>}
function HandshakeIcon(){return <Users/>}
