'use client'
import Image from 'next/image'
import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import {House,CarFront,BriefcaseBusiness,Users,Monitor,Building2,UserRoundPlus,ClipboardList,MessageCircle,CheckCircle,ArrowRight,ShieldCheck,Zap,Headphones,Home} from 'lucide-react'

const services=[
 {title:'Immobilier',desc:'Achetez, vendez ou louez maisons, appartements, terrains et locaux.',image:'/images/real-estate-villa.png',icon:House,href:'/immobilier'},
 {title:'Automobile',desc:'Trouvez ou vendez des véhicules neufs et d’occasion.',image:'/images/auto-rav4.webp',icon:CarFront,href:'/automobile'},
 {title:'Emploi',desc:'Publiez vos offres, trouvez des talents et développez votre équipe.',image:'/images/about-activity-jobs.jpg',icon:BriefcaseBusiness,href:'/offres-emploi'},
 {title:'Placement Personnel',desc:'Trouvez du personnel qualifié (ménage, nounou, chauffeur, etc.).',image:'/images/placement-team.png',icon:Users,href:'/placement-personnel'},
 {title:'Bureautique',desc:'Impression, traitement de documents, secrétariat et assistance administrative.',image:'/images/bureautique-hero.png',icon:Monitor,href:'/bureautique'},
 {title:'Entreprises',desc:'Services, partenariats, visibilité et solutions dédiées aux entreprises.',image:'/images/real-estate-office.png',icon:Building2,href:'/contact'},
]
const steps=[
 {title:'1. Créez votre compte',desc:'Inscrivez-vous gratuitement en quelques clics.',icon:UserRoundPlus},
 {title:'2. Publiez ou recherchez',desc:'Déposez une annonce ou trouvez l’offre qui vous intéresse.',icon:ClipboardList},
 {title:'3. Entrez en contact',desc:'Échangez en toute sécurité avec les bons interlocuteurs.',icon:MessageCircle},
 {title:'4. Concluez sereinement',desc:'Finalisez votre transaction ou votre collaboration.',icon:CheckCircle},
]
export default function ServicesPage(){
 return <main className="bks-site bks-services-page"><SiteHeader/>
  <section className="sv-hero">
   <Image src="/images/bks-home-hero.png" alt="BKS Entreprise, votre plateforme multiservices" fill priority sizes="100vw"/>
   <div className="sv-hero-overlay"/>
   <div className="sv-hero-copy"><span>BKS ENTREPRISE</span><h1>Nos <em>Services</em></h1><p>Un ensemble de solutions pratiques pour répondre<br/>à vos besoins de recrutement, de logement,<br/>de mobilité, de services et bien plus encore.</p></div>
   <div className="sv-hero-swoosh"/>
  </section>
  <div className="sv-breadcrumb"><Link href="/"><Home size={16}/>Accueil</Link><b>›</b><span>Nos Services</span></div>
  <section className="sv-content">
   <div className="sv-section-heading"><h2>Découvrez nos services</h2><i/></div>
   <div className="sv-service-grid">{services.map(({title,desc,image,icon:Icon,href})=><article className="sv-service-card" key={title}>
    <div className="sv-service-image"><Image src={image} alt={title} fill sizes="(max-width:700px) 45vw, 190px"/></div>
    <div className="sv-card-gold-curve"/>
    <div className="sv-service-copy"><Icon className="sv-card-icon"/><h3>{title}</h3><p>{desc}</p><Link href={href}>Découvrir <ArrowRight size={16}/></Link></div>
   </article>)}</div>
   <section className="sv-how"><div className="sv-section-heading"><h2>Comment ça marche ?</h2><i/></div><div className="sv-steps">{steps.map(({title,desc,icon:Icon},i)=><div className="sv-step" key={title}><div className="sv-step-icon"><Icon/></div><h3>{title}</h3><p>{desc}</p>{i!==steps.length-1&&<ArrowRight className="sv-step-arrow"/>}</div>)}</div></section>
   <section className="sv-cta"><div className="sv-cta-image"><Image src="/images/building.jpg" alt="Façade du siège BKS Entreprise" fill sizes="300px"/></div><div className="sv-cta-copy"><h2>Prêt à profiter de nos services ?</h2><p>Rejoignez dès maintenant la communauté BKS ENTREPRISE<br/>et accédez à toutes nos opportunités.</p></div><Link href="/connexion"><UserRoundPlus/>Créer un compte gratuitement</Link></section>
   <section className="sv-trust"><div><ShieldCheck/><section><b>Sécurisé</b><span>Vos données sont protégées</span></section></div><div><Zap/><section><b>Rapide</b><span>Publiez en quelques minutes</span></section></div><div><Users/><section><b>Efficace</b><span>Des mises en relation pertinentes</span></section></div><div><Headphones/><section><b>Accompagnement</b><span>Une équipe à votre écoute</span></section></div></section>
  </section>
  <SiteFooter/>
 </main>
}
