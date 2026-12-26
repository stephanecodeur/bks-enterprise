'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Building2, Target, Eye, Gem, BriefcaseBusiness, CarFront, Users, FileText, Monitor, Printer, ArrowRight, Star, ChevronRight } from 'lucide-react'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'

const sections = ['Présentation générale','Historique','Mission','Vision','Valeurs','Engagements','Notre équipe']
const activities = [
 {title:'Immobilier',icon:Building2,img:'/images/about-activity-property.jpg',href:'/immobilier'},
 {title:'Automobile',icon:CarFront,img:'/images/about-activity-car.jpg',href:'/automobile'},
 {title:'Placement de personnel',icon:Users,img:'/images/about-activity-placement.jpg',href:'/placement-personnel'},
 {title:"Offres d’emploi",icon:BriefcaseBusiness,img:'/images/about-activity-jobs.jpg',href:'/offres-emploi'},
 {title:'Services professionnels',icon:Monitor,img:'/images/about-activity-services.jpg',href:'/services'},
 {title:'Bureautique',icon:Printer,img:'/images/about-activity-office.jpg',href:'/bureautique'},
]
export default function AboutPage(){
 const [activeIndex, setActiveIndex] = useState(0)
 const panelContent = [
  {title:'Présentation générale',icon:Building2, image:'/images/about-skyline.jpg',alt:'Panorama urbain symbolisant notre ambition',body:<><p><b>BKS ENTREPRISE</b> est une structure polyvalente, innovante et engagée, qui intervient dans plusieurs domaines d’activités pour répondre aux besoins des particuliers, des professionnels et des entreprises.</p><p>Grâce à une équipe dynamique et des solutions adaptées, nous mettons notre expertise au service de vos projets, avec un engagement constant : qualité, proximité et performance.</p><p>Notre ambition est de proposer un accompagnement cohérent et des prestations adaptées aux réalités de chaque client.</p></>},
  {title:'Notre Historique',icon:Building2,image:'/images/about-hero.jpg',alt:'Environnement professionnel de BKS Entreprise',body:<><p>BKS ENTREPRISE est née de la volonté de proposer une offre de services diversifiée, accessible et fiable, capable de répondre aux besoins des particuliers comme des organisations.</p><p>Au fil de son développement, l’entreprise construit un modèle multiservices fondé sur la complémentarité de ses activités, la qualité de l’accompagnement et la recherche de solutions adaptées.</p><p>Aujourd’hui, BKS ENTREPRISE poursuit son évolution avec l’ambition de bâtir une structure solide, moderne et tournée vers la satisfaction de ses clients et partenaires.</p></>},
  {title:'Notre Mission',icon:Target,image:'/images/about-activity-services.jpg',alt:'Accompagnement et services professionnels',body:<><p>Accompagner les particuliers, les professionnels et les entreprises dans la réalisation de leurs projets en leur proposant des solutions pratiques, accessibles et professionnelles.</p><ul><li>Comprendre les besoins et proposer des prestations adaptées.</li><li>Faciliter l’accès à des services fiables dans nos différents domaines d’activité.</li><li>Assurer un accompagnement attentif, de la demande à sa réalisation.</li><li>Construire une relation durable fondée sur la confiance et la qualité.</li></ul></>},
  {title:'Notre Vision',icon:Eye,image:'/images/about-skyline.jpg',alt:'Horizon urbain et ambition de développement',body:<><p>Devenir un acteur multiservices reconnu en Côte d’Ivoire et progressivement à l’échelle africaine, grâce à la diversité de nos prestations, à la qualité de notre accompagnement et à notre capacité à créer des opportunités.</p><p>Nous voulons bâtir une entreprise moderne, structurée, accessible et attentive aux évolutions des besoins de ses clients.</p></>},
  {title:'Nos Valeurs',icon:Gem,image:'/images/about-activity-placement.jpg',alt:'Collaboration et valeurs humaines',body:<div className="about-values-list"><div className="value-line"><b>Excellence</b><span>Rechercher la qualité et le professionnalisme dans chaque prestation.</span></div><div className="value-line"><b>Transparence</b><span>Privilégier des relations claires, honnêtes et fondées sur la confiance.</span></div><div className="value-line"><b>Engagement</b><span>Assumer nos responsabilités et respecter les engagements pris.</span></div><div className="value-line"><b>Innovation</b><span>Faire évoluer nos méthodes et nos solutions selon les besoins.</span></div><div className="value-line"><b>Proximité</b><span>Être à l’écoute et proposer un accompagnement personnalisé.</span></div></div>},
  {title:'Nos Engagements',icon:Star,image:'/images/about-activity-office.jpg',alt:'Organisation et engagement professionnel',body:<><p>La satisfaction de nos clients guide notre manière de travailler. Nous nous engageons à offrir une expérience professionnelle à chaque étape de la collaboration.</p><ul><li>Accueillir et écouter chaque demande avec attention.</li><li>Présenter clairement les prestations et leurs conditions.</li><li>Proposer un suivi adapté aux besoins exprimés.</li><li>Traiter les informations et les demandes avec sérieux.</li><li>Améliorer continuellement la qualité de nos services.</li></ul></>},
  {title:'Notre Équipe',icon:Users,image:'/images/about-team.jpg',alt:'Équipe professionnelle BKS Entreprise',body:<><p>Une équipe de professionnels passionnés, à votre écoute pour vous offrir un service de qualité et des solutions sur mesure.</p><p>La complémentarité des compétences et le sens du service constituent des atouts essentiels pour accompagner les projets de nos clients et partenaires.</p><Link href="/contact" className="about-panel-cta">Nous contacter <ArrowRight size={15}/></Link></>}
 ]
 const current = panelContent[activeIndex]
 const Icon = current.icon
 return <main id="top" className="bks-site"><SiteHeader/>
 <section className="about-hero"><Image src="/images/about-hero.jpg" alt="BKS Entreprise, ses locaux et son équipe dirigeante" fill priority sizes="100vw" className="object-cover"/><div className="about-hero-overlay"/><div className="about-hero-copy"><h1>À propos de<br/><strong>BKS ENTREPRISE</strong></h1><p>Une entreprise dynamique au service<br/>de vos projets et de votre réussite</p></div></section>
 <div className="about-layout"><aside className="about-aside"><div className="about-menu"><h2><Star size={19} fill="currentColor"/> Nos Rubriques</h2>{sections.map((item,i)=><button type="button" key={item} onClick={()=>setActiveIndex(i)} className={activeIndex===i?'active':''} aria-current={activeIndex===i?'page':undefined}>{item}<ChevronRight size={17}/></button>)}</div><div className="about-quote"><Image src="/images/about-motto.jpg" alt="Bâtissons un avenir meilleur" fill sizes="220px" className="object-cover"/></div></aside>
 <div className="about-content">
  <section className="about-slider" aria-live="polite">
   <div key={activeIndex} className="about-slide-panel">
    <div className="about-section-title"><Icon size={23}/><h2>{current.title}</h2></div>
    <div className="about-detail-grid"><div className="about-detail-copy">{current.body}</div><div className="about-detail-image"><Image src={current.image} alt={current.alt} fill sizes="(max-width: 900px) 100vw, 55vw" className="object-cover"/></div></div>
    <div className="about-slide-controls"><span>{String(activeIndex+1).padStart(2,'0')} <i>/ 07</i></span><div><button type="button" onClick={()=>setActiveIndex((activeIndex+6)%7)} aria-label="Rubrique précédente">‹</button><button type="button" onClick={()=>setActiveIndex((activeIndex+1)%7)} aria-label="Rubrique suivante">›</button></div></div>
   </div>
  </section>
  <section className="about-activities"><div className="about-section-title"><BriefcaseBusiness size={22}/><h2>Nos Activités</h2></div><div className="about-activity-grid">{activities.map(({title,icon:ActivityIcon,img,href})=><Link href={href} className="about-activity-card" key={title}><div><Image src={img} alt={title} fill sizes="18vw" className="object-cover"/></div><b><ActivityIcon size={14}/>{title}</b></Link>)}</div></section>
 </div></div><SiteFooter/></main>
}
