 'use client'
import Image from 'next/image'
import Link from 'next/link'
import {useState} from 'react'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import {Printer,Copy,ScanText,Laptop,FilePenLine,Folder,FileText,Send,MessageCircle,Phone,ShieldCheck,Timer,Award,Coins,Headphones,Truck,Zap,Lock,CalendarDays,CheckCircle2,ClipboardList} from 'lucide-react'

const services=[
 {title:'Impression',desc:'Documents, affiches, brochures, flyers...',icon:Printer},
 {title:'Photocopie',desc:'Noir & blanc, couleur, petits et grands volumes',icon:Copy},
 {title:'Numérisation',desc:'Scan de documents, archivage numérique',icon:ScanText},
 {title:'Secrétariat',desc:'Saisie, mise en forme, relecture, création de CV',icon:Laptop},
 {title:'Traitement de documents',desc:'Rapports, mémoires, présentations, business plan',icon:FilePenLine},
 {title:'Pack administratif',desc:'Démarches, courriers, formulaires, dossiers...',icon:Folder},
]
const prices=[
 ['Impression N&B (A4)','à partir de 50 FCFA / page'],
 ['Impression Couleur (A4)','à partir de 150 FCFA / page'],
 ['Photocopie N&B (A4)','à partir de 50 FCFA / page'],
 ['Photocopie Couleur (A4)','à partir de 150 FCFA / page'],
 ['Numérisation (Scan)','à partir de 100 FCFA / page'],
 ['Saisie de document','à partir de 1 000 FCFA / page'],
 ['Conception de CV','à partir de 5 000 FCFA'],
 ['Mise en page (rapport, mémoire)','à partir de 10 000 FCFA'],
]
export default function BureautiquePage(){
 const [selected,setSelected]=useState('Impression')
 return <main className="bureau-ref-page"><SiteHeader/>
  <section className="br-hero"><Image src="/images/bureautique-hero.png" alt="Services bureautiques BKS ENTREPRISE" fill priority sizes="100vw"/><div className="br-hero-shade"/><div className="br-hero-copy"><span>B K S&nbsp; E N T R E P R I S E</span><h1>Espace <em>Bureautique</em></h1><p>Tous vos services administratifs, d’impression et de<br className="desktop-only"/> traitement de documents, rapides, professionnels et fiables.</p><div className="br-promises"><b><Zap/> Service rapide</b><b><ShieldCheck/> Qualité professionnelle</b><b><Lock/> Confidentialité garantie</b><b><Truck/> Retrait ou Livraison</b></div></div></section>
  <div className="br-breadcrumb"><Link href="/">⌂ &nbsp; Accueil</Link><span>›</span><b>Bureautique</b></div>
  <section className="br-services"><h2>Nos services bureautiques</h2><i className="br-underline"/><div className="br-service-grid">{services.map((s,i)=>{const Icon=s.icon;return <button key={s.title} onClick={()=>setSelected(s.title)} className={selected===s.title?'chosen':''}><Icon/><b>{s.title}</b><span>{s.desc}</span></button>})}</div></section>
  <section className="br-main">
   <div className="br-printer-photo"><Image src="/images/bureau-photocopie.webp" alt="Imprimante et photocopieuse professionnelle" fill sizes="(max-width:700px) 90vw, 28vw"/></div>
   <div className="br-price-panel" id="tarifs"><h2>Tarifs indicatifs</h2><i className="br-underline"/><div className="br-price-list">{prices.map(([name,price],i)=><div key={name}><FileText/><b>{name}</b><strong>{price}</strong></div>)}</div></div>
   <aside className="br-request"><div className="br-request-heading"><FileText/><h2>Demander un service</h2></div><p>Envoyez votre demande et recevez un devis rapidement.</p><Link href="/contact?objet=demande-bureautique" className="br-primary"><Send/> Faire une demande en ligne</Link><a href="https://wa.me/2250707557173" className="br-secondary whatsapp"><MessageCircle/> Commander sur WhatsApp</a><a href="tel:+2250707557173" className="br-secondary"><Phone/> Nous appeler : +225 07 07 55 71 73</a></aside>
  </section>
  <section className="br-benefits"><div className="br-benefit-intro"><h2>Pourquoi choisir<br/>notre service ?</h2><i className="br-underline"/></div><div><Timer/><b>Rapidité</b><span>Délais courts<br/>respectés</span></div><div><Award/><b>Qualité</b><span>Un rendu professionnel<br/>et soigné</span></div><div><ShieldCheck/><b>Confidentialité</b><span>Sécurité de vos<br/>documents</span></div><div><Coins/><b>Tarifs compétitifs</b><span>Des prix adaptés<br/>à tous les besoins</span></div><div><Headphones/><b>Accompagnement</b><span>Une équipe à votre écoute<br/>et disponible</span></div></section>
  <section className="br-cta"><div className="br-cta-image"><Image src="/images/bureau-fournitures.webp" alt="Fournitures et dossiers BKS" fill/></div><div><h2>Un besoin en <em>impression</em> ou en <em>traitement de documents</em> ?</h2><p>Confiez-nous vos travaux bureautiques et gagnez du temps !</p></div><Link href="/contact?objet=devis-bureautique"><CalendarDays/> Demander un devis</Link></section>
  <SiteFooter/>
 </main>
}
