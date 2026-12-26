 'use client'
import Image from 'next/image'
import {useState} from 'react'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import {Printer,Search,Star,Clock,ThumbsUp,Headset,Send,UserRound,Phone,Mail,FileText,CheckCircle2,ArrowRight,Timer,ShieldCheck,Handshake} from 'lucide-react'

const prestations=[
 {title:'Traitement de texte',desc:'Saisie et mise en page professionnelle de vos documents.',image:'/images/bureau-traitement-texte.webp'},
 {title:'Photocopie couleur et noir & blanc',desc:'Reproduction rapide et soignée de vos documents.',image:'/images/bureau-photocopie.webp'},
 {title:'Reliure & impression',desc:'Reliure, brochage et impression de vos dossiers.',image:'/images/bureau-reliure.webp'},
 {title:'Numérisation',desc:'Conversion de vos documents au format numérique.',image:'/images/bureau-numerisation.webp'},
 {title:'Mise en page graphique',desc:'Rapports, présentations, brochures et supports visuels.',image:'/images/bureau-mise-en-page.webp'},
 {title:'Photos d’identité',desc:'Photos au format adapté à vos dossiers administratifs.',image:'/images/bureau-photos-identite.webp'},
 {title:'Création de documents',desc:'CV, rapports, mémoires, lettres et présentations.',image:'/images/bureau-creation-documents.webp'},
 {title:'Fournitures de bureau',desc:'Papeterie et consommables pour votre espace de travail.',image:'/images/bureau-fournitures.webp'},
 {title:'Plastification',desc:'Protection et finition de vos documents et supports.',image:'/images/bureau-plastification.webp'},
 {title:'Services divers',desc:'Courrier, scan, envoi d’e-mail et assistance bureautique.',image:'/images/bureau-services-divers.webp'},
]
export default function BureautiquePage(){
 const [service,setService]=useState(''),[name,setName]=useState(''),[phone,setPhone]=useState(''),[email,setEmail]=useState(''),[message,setMessage]=useState(''),[sent,setSent]=useState(false),[filter,setFilter]=useState('Toutes les prestations')
 const shown=filter==='Toutes les prestations'?prestations:prestations.filter(p=>p.title===filter)
 function submit(e:React.FormEvent){e.preventDefault();setSent(true)}
 return <main className="bureautique-page"><SiteHeader/>
  <section className="bureau-hero">
   <div className="bureau-hero-photo"><Image src="/images/bureautique-hero.png" alt="Professionnelle dans un espace de services bureautiques" fill priority sizes="100vw"/></div>
   <div className="bureau-hero-copy"><span>Services Bureautiques</span><h1>Vos travaux de bureau<br/>en toute simplicité !</h1><p>Rapidité · Qualité · Professionnalisme</p></div>
   <div className="bureau-hero-slogan">Un service complet<br/>pour tous vos besoins<br/><b>bureautiques !</b></div>
  </section>
  <section className="bureau-shortcuts">
   <label className="bureau-filter"><Search/><select value={filter} onChange={e=>setFilter(e.target.value)}><option>Toutes les prestations</option>{prestations.map(p=><option key={p.title}>{p.title}</option>)}</select></label>
   <a href="#tarifs"><Star/> Nos tarifs</a><a href="#delais"><Clock/> Délais de traitement</a><a href="#qualite"><ThumbsUp/> Qualité garantie</a><a href="#contact"><Headset/> Assistance 7j/7</a>
  </section>
  <div className="bureau-layout">
   <section className="bureau-services">
    <div className="bureau-section-heading"><h2><Printer/> Nos prestations</h2><a href="#contact">Demander un service <ArrowRight/></a></div>
    <div className="bureau-grid">{shown.map((p,i)=><article className="bureau-card" key={p.title}>
      <div className="bureau-card-photo"><Image src={p.image} alt={p.title} fill sizes="(max-width:700px) 90vw, (max-width:1100px) 30vw, 18vw"/></div>
      <h3>{p.title}</h3><p>{p.desc}</p><button onClick={()=>{setService(p.title);document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}}>En savoir plus <ArrowRight/></button>
     </article>)}</div>
   </section>
   <aside className="bureau-aside" id="contact"><div className="bureau-form-panel"><h2><Send/> Demande de service</h2><p>Décrivez votre besoin, nous vous répondons rapidement.</p>
    {sent?<div className="bureau-success"><CheckCircle2/><h3>Demande préparée</h3><p>Le formulaire est opérationnel côté interface. Son envoi réel nécessitera le raccordement à l’adresse e-mail ou au serveur de BKS ENTREPRISE.</p><button onClick={()=>setSent(false)}>Nouvelle demande</button></div>:<form onSubmit={submit}>
     <label><UserRound/><input value={name} onChange={e=>setName(e.target.value)} required placeholder="Nom et prénom *"/></label>
     <label><Phone/><input value={phone} onChange={e=>setPhone(e.target.value)} required placeholder="Téléphone *"/></label>
     <label><Mail/><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="E-mail *"/></label>
     <label><FileText/><select required value={service} onChange={e=>setService(e.target.value)}><option value="">Choisir une prestation</option>{prestations.map(p=><option key={p.title}>{p.title}</option>)}</select></label>
     <textarea rows={4} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Votre message..."/>
     <button type="submit"><Send/> Envoyer ma demande</button>
    </form>}
   </div><div className="bureau-aside-promo"><b>Un service rapide<br/>et de qualité !</b><span>Votre satisfaction, notre priorité.</span></div></aside>
  </div>
  <section className="bureau-benefits" id="qualite"><div id="delais"><Timer/><b>Travail rapide</b></div><div><ShieldCheck/><b>Qualité garantie</b></div><div id="tarifs"><Handshake/><b>Tarifs compétitifs</b></div><div><Headset/><b>Assistance 7j/7</b></div><strong>BKS ENTREPRISE<small>Votre partenaire de confiance !</small></strong></section>
  <SiteFooter/>
 </main>
}
