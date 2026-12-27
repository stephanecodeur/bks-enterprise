'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search, UserRound, UserPlus, ChevronDown, Menu, X } from 'lucide-react'
import { useState } from 'react'

const groups = [
 {label:'Annonces',items:[['Toutes les annonces','/annonces'],['Immobilier','/immobilier'],['Automobile','/automobile'],['Emploi','/offres-emploi'],['Placement de personnel','/placement-personnel']]},
 {label:'Services',items:[['Tous nos services','/services'],['Bureautique','/bureautique'],['Placement de personnel','/placement-personnel'],['Immobilier','/immobilier'],['Automobile','/automobile']]}
]
export default function SiteHeader(){
 const pathname=usePathname()
 const [open,setOpen]=useState(false)
 const [dropdown,setDropdown]=useState<string|null>(null)
 const active=(href:string)=>pathname===href || (href!=='/'&&pathname.startsWith(href))
 return <header className="bks-reference-header">
  <Link href="/" className="bks-reference-logo" aria-label="BKS Entreprise - Accueil"><Image src="/images/logo.jpg" alt="BKS ENTREPRISE" fill priority sizes="150px"/></Link>
  <span className="bks-reference-divider"/>
  <button className="bks-reference-mobile" onClick={()=>setOpen(!open)} aria-label={open?'Fermer le menu':'Ouvrir le menu'}>{open?<X/>:<Menu/>}</button>
  <nav className={open?'bks-reference-nav open':'bks-reference-nav'}>
   <Link href="/" onClick={()=>{setOpen(false);setDropdown(null)}} className={pathname==='/'?'active':''}>Accueil</Link>
   <Link href="/a-propos" onClick={()=>{setOpen(false);setDropdown(null)}} className={active('/a-propos')?'active':''}>À propos</Link>
   {groups.map(group=><div className="bks-nav-dropdown" key={group.label}>
    <button type="button" className={group.items.some(([,href])=>active(href))?'active':''} aria-expanded={dropdown===group.label} onClick={()=>setDropdown(dropdown===group.label?null:group.label)}>{group.label}<ChevronDown size={15}/></button>
    <div className={'bks-nav-dropdown-menu'+(dropdown===group.label?' expanded':'')}>
     {group.items.map(([label,href])=><Link key={label+href} href={href} onClick={()=>{setOpen(false);setDropdown(null)}}>{label}</Link>)}
    </div>
   </div>)}
   <Link href="/contact" onClick={()=>{setOpen(false);setDropdown(null)}} className={active('/contact')?'active':''}>Contact</Link>
  </nav>
  <Link href="/annonces" className="bks-reference-search" aria-label="Rechercher une annonce"><Search/></Link>
  <Link href="/connexion" className="bks-reference-login"><UserRound size={17}/><span>Connexion</span></Link>
  <Link href="/connexion" className="bks-reference-register"><UserPlus size={17}/><span>S’inscrire</span></Link>
 </header>
}
