'use client'
import Image from 'next/image'
import {useState} from 'react'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import {Phone,Mail,MapPin,Clock,Send,UserRound,MessageSquare,Building2,Headset,CheckCircle2,ArrowRight,Facebook,Linkedin,Instagram,Globe2} from 'lucide-react'

const topics=['Demande d’information générale','Immobilier – Achat / Location','Automobile – Vente / Location','Placement de personnel','Offres d’emploi / Recrutement','Services professionnels','Services bureautiques','Partenariat / Collaboration','Autre demande']
export default function ContactPage(){
 const [name,setName]=useState(''),[email,setEmail]=useState(''),[phone,setPhone]=useState(''),[topic,setTopic]=useState(''),[message,setMessage]=useState(''),[sent,setSent]=useState(false)
 function submit(e:React.FormEvent){e.preventDefault();setSent(true)}
 return <main className="bks-contact-page"><SiteHeader/>
  <section className="contact-hero">
   <Image src="/images/services-hero.png" alt="Espace professionnel BKS ENTREPRISE" fill priority sizes="100vw"/>
   <div className="contact-hero-overlay"/>
   <div className="contact-hero-copy"><span>Contactez-nous</span><h1>Parlons de votre projet<br/>et construisons votre réussite</h1><p>Une question, un besoin ou un partenariat ? Notre équipe est à votre écoute.</p></div>
   <div className="contact-hero-slogan">Votre satisfaction,<br/><b>notre priorité !</b></div>
  </section>
  <section className="contact-intro"><span className="contact-eyebrow">BKS ENTREPRISE À VOTRE ÉCOUTE</span><h2>Comment pouvons-nous vous aider ?</h2><p>Choisissez le moyen de contact qui vous convient ou transmettez-nous directement votre demande via le formulaire.</p></section>
  <section className="contact-main">
   <div className="contact-left">
    <div className="contact-info-grid">
     <a className="contact-info-card" href="tel:+2250707557173"><span><Phone/></span><div><b>Téléphone</b><strong>+225 07 07 55 71 73</strong><small>Appelez-nous pour échanger avec notre équipe.</small></div></a>
     <a className="contact-info-card" href="mailto:contact@bksentreprise.com"><span><Mail/></span><div><b>E-mail</b><strong>contact@bksentreprise.com</strong><small>Écrivez-nous, nous vous répondrons.</small></div></a>
     <div className="contact-info-card"><span><MapPin/></span><div><b>Localisation</b><strong>Abidjan, Côte d’Ivoire</strong><small>Nous intervenons selon vos besoins.</small></div></div>
     <div className="contact-info-card"><span><Clock/></span><div><b>Disponibilité</b><strong>À votre écoute</strong><small>Contactez-nous pour convenir d’un rendez-vous.</small></div></div>
    </div>
    <div className="contact-visit-card"><div className="contact-visit-icon"><Building2/></div><div><h3>Un projet à nous présenter ?</h3><p>Notre équipe vous accompagne dans vos démarches en immobilier, automobile, recrutement et services professionnels.</p><a href="#contact-form">Présenter mon projet <ArrowRight/></a></div></div>
    <div className="contact-social-card"><div><b>Suivez BKS ENTREPRISE</b><small>Retrouvez nos actualités et nos réalisations.</small></div><div className="contact-social-links"><a href="#" aria-label="Facebook"><Facebook/></a><a href="#" aria-label="LinkedIn"><Linkedin/></a><a href="#" aria-label="Instagram"><Instagram/></a></div></div>
   </div>
   <aside className="contact-form-card" id="contact-form"><div className="contact-form-heading"><span><Send/></span><div><h2>Envoyez-nous un message</h2><p>Remplissez les champs ci-dessous.</p></div></div>
    {sent?<div className="contact-success"><CheckCircle2/><h3>Votre message est prêt !</h3><p>Le formulaire est bien pris en compte dans cette interface. Pour recevoir réellement les messages, il reste à connecter le formulaire à l’e-mail ou au serveur de BKS ENTREPRISE.</p><button onClick={()=>{setSent(false);setName('');setEmail('');setPhone('');setTopic('');setMessage('')}}>Envoyer un autre message</button></div>:<form onSubmit={submit} className="contact-form">
     <label><span>Nom et prénom *</span><div><UserRound/><input value={name} onChange={e=>setName(e.target.value)} required placeholder="Votre nom complet"/></div></label>
     <div className="contact-form-row"><label><span>Adresse e-mail *</span><div><Mail/><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="nom@exemple.com"/></div></label><label><span>Téléphone *</span><div><Phone/><input value={phone} onChange={e=>setPhone(e.target.value)} required placeholder="+225 ..."/></div></label></div>
     <label><span>Objet de votre demande *</span><div><MessageSquare/><select value={topic} onChange={e=>setTopic(e.target.value)} required><option value="">Sélectionnez un sujet</option>{topics.map(t=><option key={t}>{t}</option>)}</select></div></label>
     <label><span>Votre message *</span><textarea rows={5} value={message} onChange={e=>setMessage(e.target.value)} required placeholder="Décrivez votre besoin ou votre projet..."/></label>
     <label className="contact-consent"><input type="checkbox" required/> J’accepte que mes informations soient utilisées pour traiter ma demande.</label>
     <button type="submit" className="contact-submit">Envoyer mon message <Send/></button>
    </form>}
   </aside>
  </section>
  <section className="contact-bottom-banner"><div><Headset/><span><b>Besoin d’un échange direct ?</b><small>Notre équipe est disponible pour vous orienter.</small></span></div><a href="tel:+2250707557173">Appelez-nous <Phone/></a></section>
  <SiteFooter/>
 </main>
}
