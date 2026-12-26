'use client'
import Image from 'next/image'
import Link from 'next/link'
import {useMemo,useState} from 'react'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import {Users,Handshake,BriefcaseBusiness,UserRound,FileText,HelpCircle,ArrowRight,CheckCircle2,Search,MapPin,CalendarDays,Send,ShieldCheck,Clock3,Star,X} from 'lucide-react'

const profiles=[
 {title:'Personnel de bureau',desc:'Assistants administratifs et agents de bureau',category:'Administration',symbol:'▤'},
 {title:'Secrétaires',desc:'Secrétariat, accueil et gestion documentaire',category:'Administration',symbol:'▣'},
 {title:'Commerciaux',desc:'Vente, prospection et relation client',category:'Commercial',symbol:'◈'},
 {title:'Informaticiens',desc:'Techniciens, développeurs et support IT',category:'Informatique',symbol:'⌘'},
 {title:'Personnel de maison',desc:'Employés de maison et aides polyvalentes',category:'Services',symbol:'⌂'},
 {title:'Cuisiniers',desc:'Cuisiniers et agents de restauration',category:'Restauration',symbol:'♨'},
]
const offers=[
 {role:'Commercial(e) expérimenté(e)',company:'Groupe Horizon',place:'Abidjan Plateau',date:'07/12/2026',type:'CDI'},
 {role:'Technicien informatique',company:'Tech CI',place:'Cocody',date:'06/12/2026',type:'CDD'},
 {role:'Assistante de direction',company:'BKS ENTREPRISE',place:'Marcory',date:'05/12/2026',type:'CDI'},
]
export default function PlacementPersonnelPage(){
 const [category,setCategory]=useState('Tous'),[query,setQuery]=useState(''),[modal,setModal]=useState(''),[submitted,setSubmitted]=useState(false),[name,setName]=useState(''),[email,setEmail]=useState(''),[phone,setPhone]=useState(''),[details,setDetails]=useState('')
 const filteredProfiles=useMemo(()=>profiles.filter(p=>(category==='Tous'||p.category===category)&&(!query||`${p.title} ${p.desc}`.toLowerCase().includes(query.toLowerCase()))),[category,query])
 const filteredOffers=offers.filter(o=>!query||`${o.role} ${o.company} ${o.place}`.toLowerCase().includes(query.toLowerCase()))
 const open=(kind:string)=>{setModal(kind);setSubmitted(false)}
 const shortcuts=[{label:'Nos services de placement',icon:Handshake,action:()=>document.getElementById('placement-services')?.scrollIntoView({behavior:'smooth'})},{label:'Profils professionnels',icon:Users,action:()=>document.getElementById('placement-profiles')?.scrollIntoView({behavior:'smooth'})},{label:'Espace Employeur',icon:BriefcaseBusiness,action:()=>open('Demande de recrutement')},{label:'Espace Candidat',icon:UserRound,action:()=>open('Inscription candidat')},{label:'Suivi des demandes',icon:FileText,action:()=>open('Suivi des demandes')},{label:'FAQ',icon:HelpCircle,action:()=>document.getElementById('placement-faq')?.scrollIntoView({behavior:'smooth'})}]
 return <main id="top" className="page-wrap placement-page"><SiteHeader/>
  <section className="placement-hero"><div className="placement-hero-copy"><span className="placement-kicker">Placement de personnel</span><h1>Trouvez les meilleurs talents<br/>pour votre entreprise</h1><p>Un service professionnel, rapide et fiable</p><button onClick={()=>open('Demande de recrutement')}><FileText/> Déposer une demande <ArrowRight/></button></div><div className="placement-hero-image"><Image src="/images/placement-team.png" alt="Équipe de professionnels" fill priority sizes="(max-width:760px) 100vw,70vw"/></div><div className="placement-hero-note"><b>Des profils qualifiés<br/>pour tous vos besoins</b><span>✓ Recrutement</span><span>✓ Intérim</span><span>✓ Placement</span></div></section>
  <section className="placement-shortcuts">{shortcuts.map(({label,icon:Icon,action})=><button key={label} onClick={action}><Icon/><span>{label}</span></button>)}</section>
  <section className="placement-main-grid" id="placement-services">
   <aside className="placement-side"><div className="placement-panel-title"><BriefcaseBusiness/> Espace Employeur</div><p>Trouvez le profil idéal pour votre entreprise</p><ul><li><CheckCircle2/>Publier une offre de recrutement</li><li><CheckCircle2/>Consulter les candidatures</li><li><CheckCircle2/>Gérer vos demandes</li><li><CheckCircle2/>Suivre vos recrutements</li></ul><button onClick={()=>open('Demande de recrutement')}>Accéder à votre espace <ArrowRight/></button><div className="placement-side-photo"><Handshake/></div></aside>
   <section className="placement-center"><div className="placement-section-heading"><h2><Users/> Nos Profils Professionnels</h2><button onClick={()=>{setCategory('Tous');setQuery('')}}>Voir tous les profils <ArrowRight/></button></div>
    <div className="placement-profile-tools"><div className="placement-category-tabs">{['Tous','Administration','Commercial','Informatique','Services','Restauration'].map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><label><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher un profil ou une offre..."/></label></div>
    <div className="placement-profile-grid" id="placement-profiles">{filteredProfiles.map(p=><button className="placement-profile-card" key={p.title} onClick={()=>open(`Demande de profil : ${p.title}`)}><span className="placement-profile-icon">{p.symbol}</span><b>{p.title}</b><small>{p.desc}</small><em>Demander ce profil <ArrowRight/></em></button>)}</div>
    <div className="placement-section-heading placement-offers-heading"><h2><BriefcaseBusiness/> Offres Récentes</h2><Link href="/offres-emploi">Voir toutes les offres <ArrowRight/></Link></div>
    <div className="placement-offers-table"><div className="placement-table-head"><span>Poste</span><span>Entreprise</span><span>Localisation</span><span>Date</span><span>Action</span></div>{filteredOffers.map(o=><div className="placement-table-row" key={o.role}><b><BriefcaseBusiness/>{o.role}<small>{o.type}</small></b><span>{o.company}</span><span><MapPin/>{o.place}</span><span><CalendarDays/>{o.date}</span><button onClick={()=>open(`Candidature : ${o.role}`)}>Postuler <ArrowRight/></button></div>)}{filteredOffers.length===0&&<p className="placement-no-results">Aucune offre ne correspond à votre recherche.</p>}</div>
   </section>
   <aside className="placement-side placement-candidate"><div className="placement-panel-title"><UserRound/> Espace Candidat</div><p>Construisez votre avenir professionnel</p><ul><li><CheckCircle2/>Créer votre profil</li><li><CheckCircle2/>Déposer votre CV</li><li><CheckCircle2/>Consulter les offres</li><li><CheckCircle2/>Suivre vos candidatures</li></ul><button onClick={()=>open('Inscription candidat')}>Accéder à votre espace <ArrowRight/></button><div className="placement-side-photo candidate-photo"><Star/></div></aside>
  </section>
  <section className="placement-benefits"><div><Handshake/><b>Un accompagnement<br/>personnalisé</b></div><div><ShieldCheck/><b>Des recrutements<br/>sécurisés</b></div><div><Clock3/><b>Une réponse<br/>rapide</b></div><div><Star/><b>Votre satisfaction,<br/>notre priorité</b></div></section>
  <section className="placement-faq" id="placement-faq"><h2>Comment fonctionne notre service de placement ?</h2><div><article><b>1. Définition du besoin</b><p>Nous échangeons avec votre entreprise pour comprendre le poste, les compétences et les conditions recherchées.</p></article><article><b>2. Recherche et présélection</b><p>Nous identifions des profils adaptés et organisons une première sélection des candidatures.</p></article><article><b>3. Mise en relation</b><p>Les profils retenus vous sont présentés pour la suite du processus de recrutement.</p></article></div></section>
  <SiteFooter/>
  {modal&&<div className="placement-modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setModal('')}}><section className="placement-modal" role="dialog" aria-modal="true" aria-labelledby="placement-modal-title"><button className="placement-modal-close" onClick={()=>setModal('')} aria-label="Fermer"><X/></button>{submitted?<div className="placement-success"><CheckCircle2/><h2>Formulaire validé</h2><p>Cette démonstration ne transmet pas encore les données. Le formulaire devra être relié au système de réception des demandes de BKS ENTREPRISE.</p><button onClick={()=>setModal('')}>Fermer</button></div>:<><span className="placement-kicker">BKS ENTREPRISE</span><h2 id="placement-modal-title">{modal}</h2><p>Renseignez vos coordonnées et votre besoin afin de préparer votre demande.</p><form onSubmit={e=>{e.preventDefault();setSubmitted(true)}}><label>Nom et prénom<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Votre nom"/></label><label>Adresse e-mail<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="vous@exemple.com"/></label><label>Téléphone<input required value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+225 ..."/></label><label>Votre demande<textarea required rows={4} value={details} onChange={e=>setDetails(e.target.value)} placeholder="Décrivez votre besoin..."/></label><button type="submit"><Send/> Valider la demande</button></form></>}</section></div>}
 </main>
}
