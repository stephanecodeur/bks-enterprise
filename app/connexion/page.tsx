'use client'
import Image from 'next/image'
import Link from 'next/link'
import {useState} from 'react'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import {LockKeyhole,UserRound,Eye,EyeOff,LogIn,Users,BriefcaseBusiness,UserSearch,Settings,ArrowRight,ShieldCheck,Headset,Handshake,Trophy,Mail,Phone,CheckCircle2,Home} from 'lucide-react'

const roles=[
 {key:'client',title:'Client',desc:'Accédez à vos services (immobilier, automobile, bureautique…).',icon:Users,color:'blue'},
 {key:'candidate',title:'Candidat',desc:'Créez votre profil et postulez à nos offres.',icon:UserSearch,color:'green'},
 {key:'employer',title:'Employeur',desc:'Publiez vos offres et trouvez les meilleurs talents.',icon:BriefcaseBusiness,color:'orange'},
 {key:'admin',title:'Administrateur',desc:'Accédez à votre espace de gestion.',icon:Settings,color:'purple'},
]
export default function ConnexionPage(){
 const [showPassword,setShowPassword]=useState(false),[remember,setRemember]=useState(true)
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[loginMessage,setLoginMessage]=useState('')
 const [role,setRole]=useState(''),[registerOpen,setRegisterOpen]=useState(false),[forgotOpen,setForgotOpen]=useState(false)
 const [fullName,setFullName]=useState(''),[registerEmail,setRegisterEmail]=useState(''),[registerPhone,setRegisterPhone]=useState(''),[registerPassword,setRegisterPassword]=useState(''),[registerMessage,setRegisterMessage]=useState('')
 function login(e:React.FormEvent){e.preventDefault();setLoginMessage("L’interface de connexion est prête. Il reste à la relier au système d’authentification sécurisé de BKS ENTREPRISE.")}
 function register(e:React.FormEvent){e.preventDefault();setRegisterMessage("Votre formulaire est prêt. La création effective du compte nécessitera le raccordement au serveur BKS ENTREPRISE.")}
 return <main className="bks-auth-page"><SiteHeader/>
  <section className="auth-hero">
   <Image src="/images/placement-team.png" alt="Professionnels accompagnant les clients BKS ENTREPRISE" fill priority sizes="100vw"/>
   <div className="auth-hero-shade"/>
   <div className="auth-hero-copy"><span>Connexion / Inscription</span><h1>Accédez à votre espace personnel</h1><p>Gérez vos activités en toute simplicité avec BKS ENTREPRISE</p></div>
   <div className="auth-hero-slogan">Ensemble, avançons<br/>vers vos <b>objectifs !</b></div>
  </section>
  <section className="auth-panels">
   <div className="auth-panel auth-login-panel">
    <div className="auth-panel-title"><LockKeyhole/><h2>Connexion à votre compte</h2></div>
    <div className="auth-panel-body">
     <form onSubmit={login} className="auth-login-form">
      <label className="auth-input"><UserRound/><input type="text" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Votre adresse e-mail ou numéro de téléphone" required/></label>
      <label className="auth-input"><LockKeyhole/><input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Votre mot de passe" required/><button type="button" className="auth-eye" onClick={()=>setShowPassword(!showPassword)} aria-label="Afficher ou masquer le mot de passe">{showPassword?<EyeOff/>:<Eye/>}</button></label>
      <div className="auth-login-options"><label className="auth-remember"><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)}/> Se souvenir de moi</label><button type="button" className="auth-text-button" onClick={()=>setForgotOpen(true)}>Mot de passe oublié ?</button></div>
      <button className="auth-submit" type="submit"><LogIn/> Se connecter</button>
      {loginMessage&&<p className="auth-notice"><CheckCircle2/>{loginMessage}</p>}
     </form>
     <div className="auth-or"><span/>ou<span/></div>
     <div className="auth-socials">
      <button type="button" className="facebook" onClick={()=>setLoginMessage("La connexion Facebook sera disponible après configuration du service.")}>f <span>Continuer avec<br/>Facebook</span></button>
      <button type="button" className="google" onClick={()=>setLoginMessage("La connexion Google sera disponible après configuration du service.")}>G <span>Continuer avec<br/>Google</span></button>
      <button type="button" className="whatsapp" onClick={()=>setLoginMessage("La connexion WhatsApp nécessitera une intégration dédiée.")}>◉ <span>Continuer avec<br/>WhatsApp</span></button>
     </div>
    </div>
   </div>
   <div className="auth-panel auth-register-panel">
    <div className="auth-panel-title"><Users/><h2>Créer votre compte</h2></div>
    <div className="auth-panel-body">
     <p className="auth-community">Rejoignez la communauté BKS ENTREPRISE</p>
     <div className="auth-role-grid">{roles.map(({key,title,desc,icon:Icon,color})=><button key={key} className={`auth-role-card ${color}`} onClick={()=>{setRole(key);setRegisterOpen(true);setRegisterMessage('')}}><span className="auth-role-icon"><Icon/></span><span className="auth-role-copy"><b>{title}</b><small>{desc}</small><strong>S’inscrire <ArrowRight/></strong></span></button>)}</div>
    </div>
   </div>
  </section>
  <section className="auth-trust"><div><ShieldCheck/><b>Sécurité garantie<br/>de vos données</b></div><div><Headset/><b>Assistance 7j/7</b></div><div><Handshake/><b>Un partenaire<br/>de confiance</b></div><div><Trophy/><b>Une expertise<br/>reconnue</b></div><strong>BKS ENTREPRISE<small>Votre partenaire de réussite !</small></strong></section>
  <footer className="auth-footer"><span>© 2026 BKS ENTREPRISE. Tous droits réservés.</span><Link href="/mentions-legales">Mentions légales</Link><Link href="/confidentialite">Politique de confidentialité</Link><Link href="/conditions">Conditions d’utilisation</Link><Link href="/faq">FAQ</Link><Link className="auth-home" href="/"><Home/> Retour à l’accueil</Link></footer>
  {registerOpen&&<div className="auth-modal-backdrop" onClick={()=>setRegisterOpen(false)}><section className="auth-modal" onClick={e=>e.stopPropagation()}><button className="auth-modal-close" onClick={()=>setRegisterOpen(false)}>×</button><div className="auth-modal-heading"><span>Inscription</span><h2>Créer un compte {roles.find(r=>r.key===role)?.title}</h2><p>Renseignez les informations ci-dessous pour commencer.</p></div>{registerMessage?<div className="auth-notice"><CheckCircle2/>{registerMessage}</div>:<form className="auth-register-form" onSubmit={register}><label>Nom et prénom<input value={fullName} onChange={e=>setFullName(e.target.value)} required placeholder="Votre nom complet"/></label><label>Adresse e-mail<input type="email" value={registerEmail} onChange={e=>setRegisterEmail(e.target.value)} required placeholder="nom@exemple.com"/></label><label>Téléphone<input value={registerPhone} onChange={e=>setRegisterPhone(e.target.value)} required placeholder="+225 ..."/></label><label>Mot de passe<input type="password" value={registerPassword} onChange={e=>setRegisterPassword(e.target.value)} required minLength={8} placeholder="8 caractères minimum"/></label><button type="submit" className="auth-submit">Créer mon compte <ArrowRight/></button></form>}</section></div>}
  {forgotOpen&&<div className="auth-modal-backdrop" onClick={()=>setForgotOpen(false)}><section className="auth-modal" onClick={e=>e.stopPropagation()}><button className="auth-modal-close" onClick={()=>setForgotOpen(false)}>×</button><div className="auth-modal-heading"><span>Récupération</span><h2>Mot de passe oublié ?</h2><p>Indiquez votre adresse e-mail pour demander la réinitialisation de votre mot de passe.</p></div><form className="auth-register-form" onSubmit={e=>{e.preventDefault();setForgotOpen(false);setLoginMessage("La demande de réinitialisation est prête. Le service devra être connecté au système d’envoi d’e-mails.")}}><label>Adresse e-mail<input type="email" required placeholder="nom@exemple.com"/></label><button className="auth-submit">Envoyer la demande <ArrowRight/></button></form></section></div>}
 <SiteFooter/></main>
}
