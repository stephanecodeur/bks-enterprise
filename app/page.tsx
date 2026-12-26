import Image from 'next/image'
import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import {
  Home, CarFront, Users, BriefcaseBusiness, Palette, Printer, Headset,
  Handshake, ShieldCheck, Globe, Menu, UserRound, ChevronDown, ArrowRight,
  Facebook, Linkedin, Youtube, MessageCircle, TrendingUp, Cloud, Smartphone,
  LockKeyhole, Building2, Languages, X
} from 'lucide-react'

const activities = [
  { icon: Home, title: 'Immobilier', sub: 'Location • Vente • Gestion' },
  { icon: CarFront, title: 'Automobile', sub: 'Vente • Location • Réservation' },
  { icon: Users, title: 'Placement de personnel', sub: 'Recrutement • Intérim' },
  { icon: BriefcaseBusiness, title: "Offres d’emploi", sub: 'Trouvez votre emploi' },
  { icon: Palette, title: 'Services professionnels', sub: 'Graphisme • Communication' },
  { icon: Printer, title: 'Bureautique', sub: 'Traitement • Impression' },
]
const pageNames = ['Accueil','À propos','Immobilier','Détails bien','Automobile','Réservation','Placement personnel','Offres d’emploi','Candidature','Services pro','Bureautique','Contact']
const stats = [{icon:Home,number:'+500',label:'Biens immobiliers'},{icon:CarFront,number:'+300',label:'Véhicules disponibles'},{icon:Users,number:'+1000',label:'Clients satisfaits'},{icon:BriefcaseBusiness,number:'+200',label:"Offres d’emploi"}]

function Sidebar() {
 return <aside className="sidebar hidden xl:flex">
  <div className="side-title">Nos Activités</div>
  <div className="side-rule" />
  {activities.map(({icon:Icon,title,sub})=><a href="#services" className="activity" key={title}><Icon size={30} strokeWidth={2.7}/><span><b>{title}</b><small>{sub}</small></span></a>)}
  <div className="help-box"><Headset size={34}/><div><b>Besoin d’aide ?</b><span>Contactez-nous</span></div><strong>+225 07 07 55 71 73</strong></div>
 </aside>
}
function Hero() {
 return <section className="hero">
  <div className="hero-building"><Image src="/images/building.jpg" alt="Immeuble moderne" fill className="object-cover" sizes="180px"/></div>
  <div className="hero-copy"><h1>BKS ENTREPRISE</h1><h2>Votre partenaire de confiance<br/>pour tous vos projets</h2><div className="hero-ribbon">Immobilier · Automobile · Emploi · Services</div><div className="hero-actions"><a href="#services" className="btn-blue">Découvrir nos services</a><a href="#contact" className="btn-gold">Nous contacter</a></div></div>
  <div className="hero-family"><Image src="/images/family-hero.jpg" alt="Famille souriante" fill className="object-cover object-center" sizes="360px"/></div>
 </section>
}
function FeatureStrip(){return <div className="feature-strip">{[{icon:Handshake,title:'Professionnalisme',sub:'& Confiance'},{icon:ShieldCheck,title:'Sécurité',sub:'& Transparence'},{icon:Headset,title:'Accompagnement',sub:'Personnalisé'},{icon:Globe,title:'Service en',sub:'Français & Anglais'}].map(({icon:Icon,title,sub})=><div className="feature" key={title}><Icon size={31}/><b>{title}</b><span>{sub}</span></div>)}</div>}
function Listings(){return <section className="listings"><div className="section-heading"><h2>Nos Dernières Annonces</h2><a href="#annonces">Voir toutes les annonces <ArrowRight size={12}/></a></div><div className="listing-grid">
  <article className="listing"><b className="listing-type">Immobilier</b><div className="listing-image"><Image src="/images/property.jpg" alt="Villa moderne" fill className="object-cover"/><span>À louer</span></div><h3>Villa moderne à Cocody</h3><strong>1 500 000 FCFA / mois</strong><a href="#">Détails →</a></article>
  <article className="listing"><b className="listing-type">Automobile</b><div className="listing-image"><Image src="/images/car.jpg" alt="Véhicule SUV" fill className="object-cover"/><span>À vendre</span></div><h3>Toyota Fortuner 2022</h3><strong>22 000 000 FCFA</strong><a href="#">Détails →</a></article>
  <article className="listing"><b className="listing-type">Offres d’emploi</b><div className="listing-image"><Image src="/images/office-team.jpg" alt="Équipe professionnelle" fill className="object-cover"/><span>En cours</span></div><h3>Commercial(e) confirmé(e)</h3><strong>22 000 000 FCFA</strong><a href="#">Détails →</a></article>
  <div className="join-card"><Users size={43} fill="#f6bb28"/><h3>Rejoignez<br/>notre équipe !</h3><p>Découvrez nos offres d’emploi et postulez en ligne.</p><a href="#emploi">Postuler maintenant</a></div>
 </div></section>}
function Stats(){return <div className="stats">{stats.map(({icon:Icon,number,label})=><div key={label}><Icon size={24} fill="white"/><strong>{number}</strong><span>{label}</span></div>)}</div>}
const miniPageImages = [
  '/images/family-hero.jpg', '/images/office-team.jpg', '/images/property.jpg',
  '/images/property.jpg', '/images/car.jpg', '/images/car.jpg',
  '/images/office-team.jpg', '/images/office-team.jpg', '/images/family-hero.jpg',
  '/images/building.jpg', '/images/building.jpg', '/images/office-team.jpg',
]
function MiniPage({name,index}:{name:string,index:number}) {
 return <div className="mini-page">
  <div className="mini-top"><span>BKS ENTREPRISE</span><i/></div>
  <div className="mini-visual">
   <Image src={miniPageImages[index]} alt={`Aperçu illustré de la page ${name}`} fill sizes="120px" className="object-cover"/>
   <span className="mini-photo-shade"/>
  </div>
  <div className="mini-lines"><i/><i/><i/></div>
  <b>{name}</b>
 </div>
}
function RightRail(){return <aside className="right-rail hidden lg:block"><div className="rail-heading">Toutes les pages et sous-pages</div><div className="pages-grid">{pageNames.map((p,i)=><MiniPage key={p} name={p} index={i}/>)}</div><div className="rail-heading private-title">Espaces Privés</div><div className="private-grid"><div className="private-card"><div className="avatar">GC</div><b>Espace Client</b><small>Profil · Annonces · Messages</small></div><div className="private-card"><div className="avatar avatar-two">DC</div><b>Espace Candidat</b><small>Profil · CV · Candidatures</small></div></div><div className="admin-heading">Administration (Back-Office)</div><div className="dashboard"><div className="dash-menu"><i/><i/><i/><i/><i/></div><div className="dash-content"><b>Tableau de Bord</b><div className="dash-cards"><i/><i/><i/></div><div className="dash-chart"><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/></div></div></div></aside>}
function Footer(){return <><footer className="footer"><div className="footer-logo"><Link href="/" aria-label="Retour à l'accueil"><Image src="/images/logo.jpg" alt="BKS Entreprise" fill className="object-contain" sizes="160px"/></Link></div><div><h4>Liens utiles</h4><Link href="/a-propos">À propos</Link><a href="#services">Nos services</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></div><div><h4>Suivez-nous</h4><div className="socials"><Facebook/><Linkedin/><Youtube/><MessageCircle/></div></div><div className="newsletter"><h4>Newsletter</h4><p>Recevez nos actualités</p><form><input placeholder="Votre email" type="email"/><button>S’abonner</button></form></div></footer><div className="copyright">© 2026 BKS ENTREPRISE. Tous droits réservés. | Conçu pour vous, avec excellence. <Link href="/a-propos">À propos</Link> <a href="#top">↑</a></div></>}
function BottomFeatures(){return <div className="bottom-features">{[{icon:Globe,title:'Site Bilingue',sub:'FR / EN'},{icon:Smartphone,title:'Responsive',sub:'Tous écrans'},{icon:LockKeyhole,title:'Sécurité',sub:'Avancée'},{icon:TrendingUp,title:'SEO Optimisé',sub:''},{icon:Cloud,title:'Gestion Centralisée',sub:'Multi-activités'},{icon:Headset,title:'Support',sub:'Professionnel'}].map(({icon:Icon,title,sub})=><div key={title}><Icon size={35}/><b>{title}</b><span>{sub}</span></div>)}<div className="bottom-slogan"><b>BKS ENTREPRISE</b><span>Votre réussite, notre priorité !</span></div></div>}
export default function HomePage(){return <main id="top" className="page-wrap"><SiteHeader/><div className="layout"><Sidebar/><div className="main-column"><Hero/><FeatureStrip/><Listings/><Stats/><Footer/></div><RightRail/></div><BottomFeatures/></main>}
