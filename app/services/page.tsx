 'use client'
import Image from 'next/image'
import {useState} from 'react'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import {Palette,Monitor,PenTool,Camera,Printer,Globe,Share2,Video,Star,ArrowRight,Send,CheckCircle2,Building2,Phone,Mail,X,ChevronLeft,ChevronRight} from 'lucide-react'

const services=[
 {title:'Création d’affiches publicitaires',desc:'Des affiches attractives pour vos campagnes et événements.',icon:Monitor,tag:'Design graphique',image:'/images/service-affiche.webp'},
 {title:'Création de logos',desc:'Une identité visuelle distinctive et mémorable.',icon:PenTool,tag:'Identité visuelle',image:'/images/service-logo.webp'},
 {title:'Supports de communication',desc:'Cartes, flyers, brochures et supports imprimés.',icon:Palette,tag:'Impression & édition',image:'/images/service-supports.webp'},
 {title:'Création de pages professionnelles',desc:'Des pages web et vitrines adaptées à votre activité.',icon:Globe,tag:'Présence digitale',image:'/images/service-web.webp'},
 {title:'Gestion de pages professionnelles',desc:'Animation de vos réseaux sociaux et contenus réguliers.',icon:Share2,tag:'Réseaux sociaux',image:'/images/service-social.webp'},
 {title:'Production audiovisuelle et digitale',desc:'Photos, vidéos, interviews et contenus promotionnels.',icon:Camera,tag:'Audiovisuel',image:'/images/service-audiovisuel.webp'},
 {title:'Impression tous supports',desc:'Des impressions soignées pour valoriser votre marque.',icon:Printer,tag:'Impression',image:'/images/service-impression.webp'},
 {title:'Autres prestations graphiques',desc:'Des créations sur mesure selon vos besoins.',icon:Video,tag:'Création sur mesure',image:'/images/service-graphisme.webp'},
]
const portfolio=[
 {title:'Identité visuelle',type:'Logo & branding',tone:'brand',image:'/images/service-logo.webp'},
 {title:'Cartes professionnelles',type:'Supports imprimés',tone:'cards',image:'/images/service-supports.webp'},
 {title:'Flyers & brochures',type:'Communication',tone:'flyers',image:'/images/service-affiche.webp'},
 {title:'Communication extérieure',type:'Signalétique',tone:'outdoor',image:'/images/service-web.webp'},
 {title:'Textiles personnalisés',type:'Objets promotionnels',tone:'textile',image:'/images/service-social.webp'},
 {title:'Contenus digitaux',type:'Production & web',tone:'digital',image:'/images/service-audiovisuel.webp'},
]
export default function ServicesPage(){
 const [selected,setSelected]=useState(''),[name,setName]=useState(''),[phone,setPhone]=useState(''),[email,setEmail]=useState(''),[message,setMessage]=useState(''),[sent,setSent]=useState(false),[active,setActive]=useState(0)
 const chosen=services.find(s=>s.title===selected)
 const submit=(e:React.FormEvent)=>{e.preventDefault();setSent(true)}
 const move=(n:number)=>setActive((active+n+portfolio.length)%portfolio.length)
 return <main className="page-wrap services-page"><SiteHeader/>
  <section className="services-hero"><div className="services-hero-bg"><Image src="/images/services-hero.png" alt="Espace de création graphique et audiovisuelle" fill priority sizes="100vw"/></div><div className="services-hero-copy"><span className="services-kicker">Services professionnels</span><h1>Donnez une image forte<br/>à votre entreprise !</h1><p>Création · Communication · Visibilité</p><a href="#devis"><ArrowRight/> Demander un devis <ArrowRight/></a></div><div className="services-hero-slogan"><b>Des solutions créatives<br/>pour booster<br/>votre communication !</b></div></section>
  <div className="services-layout"><section className="services-main"><div className="services-section-title"><h2><Star/> Nos Prestations</h2><a href="#devis" aria-label="Demander un devis"><ArrowRight/></a></div><div className="services-grid">{services.map((s,i)=>{const Icon=s.icon;return <article className="service-tile" key={s.title}><div className="service-tile-icon"><Image src={s.image} alt={s.title} fill sizes="110px"/></div><div className="service-tile-copy"><span>{s.tag}</span><h3>{s.title}</h3><p>{s.desc}</p><button onClick={()=>{setSelected(s.title);document.getElementById('devis')?.scrollIntoView({behavior:'smooth'})}}>En savoir plus <ArrowRight/></button></div></article>})}</div>
   <div className="services-section-title portfolio-title"><h2><Building2/> Notre Portfolio</h2><a href="#portfolio">Voir plus de réalisations <ArrowRight/></a></div><section className="portfolio-strip" id="portfolio"><button className="portfolio-arrow" onClick={()=>move(-1)} aria-label="Précédent"><ChevronLeft/></button>{portfolio.map((p,i)=><article className={`portfolio-card portfolio-${p.tone} ${active===i?'portfolio-active':''}`} key={p.title} onClick={()=>setActive(i)}><div className="portfolio-art"><Image src={p.image} alt={p.title} fill sizes="(max-width:700px) 45vw, 180px"/></div><strong>{p.title}</strong></article>)}<button className="portfolio-arrow next" onClick={()=>move(1)} aria-label="Suivant"><ChevronRight/></button></section>
  </section>
  <aside className="services-aside" id="devis"><div className="quote-panel"><h2><Send/> Demande de devis</h2><p>Décrivez votre projet, nous vous répondons rapidement.</p>{sent?<div className="quote-success"><CheckCircle2/><h3>Votre demande est prête !</h3><p>Cette version de démonstration n’envoie pas encore les demandes. Le formulaire devra être relié à une adresse e-mail ou à un espace de gestion.</p><button onClick={()=>setSent(false)}>Nouvelle demande</button></div>:<form onSubmit={submit}><label><span><Building2/> Nom et prénom *</span><input value={name} onChange={e=>setName(e.target.value)} required placeholder="Votre nom complet"/></label><label><span><Phone/> Téléphone *</span><input value={phone} onChange={e=>setPhone(e.target.value)} required placeholder="+225 07 ..."/></label><label><span><Mail/> E-mail *</span><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="votre@email.com"/></label><label><span><Palette/> Choisir une prestation</span><select required value={selected} onChange={e=>setSelected(e.target.value)}><option value="">Sélectionner une prestation</option>{services.map(s=><option key={s.title}>{s.title}</option>)}</select></label><textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="Décrivez votre besoin..." rows={4}/><button type="submit"><Send/> Envoyer ma demande</button></form>}</div><div className="why-panel"><h3><Star/> Pourquoi choisir BKS ENTREPRISE ?</h3>{['Une équipe créative et professionnelle','Des réalisations de qualité','Un accompagnement personnalisé','Des délais respectés'].map(x=><p key={x}><CheckCircle2/>{x}</p>)}</div></aside></div>
  <section className="services-bottom"><div><Star/><b>Qualité garantie</b></div><div><Building2/><b>Partenaire de confiance</b></div><div><Phone/><b>Assistance à votre écoute</b></div><strong>BKS ENTREPRISE<br/><small>Votre partenaire de réussite !</small></strong></section>
  <SiteFooter/>
 </main>
}
