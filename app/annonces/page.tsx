"use client"
import Image from 'next/image'
import Link from 'next/link'
import {useMemo,useState} from 'react'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import {House,CarFront,BriefcaseBusiness,Users,Monitor,Building2,LayoutGrid,Search,MapPin,Heart,ArrowRight,Clock3,SlidersHorizontal,Grid2X2,List,ChevronDown,Home as HomeIcon} from 'lucide-react'

const categories=[
 {name:'Toutes les annonces',count:'12 540',icon:LayoutGrid},
 {name:'Immobilier',count:'4 820',icon:House},
 {name:'Automobile',count:'2 360',icon:CarFront},
 {name:'Emploi',count:'2 110',icon:BriefcaseBusiness},
 {name:'Placement Personnel',count:'980',icon:Users},
 {name:'Bureautique',count:'1 140',icon:Monitor},
 {name:'Entreprises',count:'1 130',icon:Building2},
]
const listings=[
 {id:1,cat:'Immobilier',tag:'Immobilier',title:'Villa moderne 4 pièces – Cocody',place:'Cocody, Abidjan',price:'650 000 FCFA / mois',time:'Publié il y a 2 jours',image:'/images/real-estate-villa.png',href:'/annonces/1'},
 {id:2,cat:'Automobile',tag:'Automobile',title:'Toyota Prado TX – 2023',place:'Abidjan, Zone 4',price:'27 500 000 FCFA',time:'Publié il y a 1 jour',image:'/images/auto-rav4.webp',href:'/annonces/2'},
 {id:3,cat:'Emploi',tag:'Emploi',title:'Responsable Commercial (H/F)',place:'Abidjan',price:'À négocier',time:'Publié il y a 3 jours',image:'/images/about-activity-jobs.jpg',href:'/annonces/3'},
 {id:4,cat:'Placement Personnel',tag:'Placement Personnel',title:'Employée de maison expérimentée',place:'Abidjan',price:'120 000 FCFA / mois',time:'Publié il y a 2 jours',image:'/images/placement-team.png',href:'/annonces/4'},
 {id:5,cat:'Bureautique',tag:'Bureautique',title:'Impression & reprographie',place:'Cocody, Angré',price:'À partir de 1 000 FCFA',time:'Publié il y a 5 heures',image:'/images/bureautique-hero.png',href:'/annonces/5'},
 {id:6,cat:'Entreprises',tag:'Entreprises',title:'Service de nettoyage & entretien',place:'Abidjan et environs',price:'Sur devis',time:'Publié il y a 1 jour',image:'/images/building.jpg',href:'/annonces/6'},
]
const cities=['Toutes les localités','Abidjan','Cocody','Plateau','Marcory','Yopougon','Angré','Riviera','Zone 4']
export default function AnnoncesPage(){
 const [category,setCategory]=useState('Toutes les annonces')
 const [query,setQuery]=useState('')
 const [city,setCity]=useState('Toutes les localités')
 const [sort,setSort]=useState('Plus récentes')
 const [view,setView]=useState('grid')
 const [favorites,setFavorites]=useState<number[]>([])
 const [chosen,setChosen]=useState<string[]>([])
 const [date,setDate]=useState('Toutes les dates')
 const [minPrice,setMinPrice]=useState('')
 const [maxPrice,setMaxPrice]=useState('')
 const filtered=useMemo(()=>listings.filter(x=>(category==='Toutes les annonces'||x.cat===category)&&(!query||`${x.title} ${x.place} ${x.cat}`.toLowerCase().includes(query.toLowerCase()))&&(city==='Toutes les localités'||x.place.toLowerCase().includes(city.toLowerCase()))&&(!chosen.length||chosen.includes(x.cat))),[category,query,city,chosen])
 const toggle=(name:string)=>setChosen(v=>v.includes(name)?v.filter(x=>x!==name):[...v,name])
 return <main className="bks-site ads-page"><SiteHeader/>
  <section className="ads-hero">
   <Image src="/images/bks-home-hero.png" alt="BKS ENTREPRISE – annonces et opportunités" fill priority sizes="100vw"/>
   <div className="ads-hero-shade"/>
   <div className="ads-hero-copy"><span>BKS ENTREPRISE</span><h1>Annonces</h1><p>Trouvez des biens, des services, des opportunités d’emploi<br/>et bien plus encore, en toute simplicité.</p><i/></div>
   <div className="ads-hero-gold"/>
  </section>
  <div className="ads-breadcrumb"><Link href="/"><HomeIcon size={16}/>Accueil</Link><b>›</b><span>Annonces</span></div>
  <div className="ads-container">
   <div className="ads-categories">{categories.map(({name,count,icon:Icon})=><button key={name} onClick={()=>setCategory(name)} className={category===name?'active':''}><Icon/><span>{name}<small>({count})</small></span></button>)}</div>
   <div className="ads-searchbar"><label><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher une annonce (ex. : villa, véhicule, emploi...)"/></label><label className="ads-city"><MapPin/><select value={city} onChange={e=>setCity(e.target.value)}>{cities.map(c=><option key={c}>{c}</option>)}</select><ChevronDown/></label><button className="ads-search-btn"><Search/>Rechercher</button></div>
   <div className="ads-results">
    <aside className="ads-filters"><h2><SlidersHorizontal/> Filtrer les annonces</h2><div className="ads-filter-group"><b>Catégorie</b>{categories.slice(1).map(c=><label key={c.name}><input type="checkbox" checked={chosen.includes(c.name)} onChange={()=>toggle(c.name)}/><span>{c.name}</span><small>({c.count})</small></label>)}</div><div className="ads-filter-group"><b>Localité</b><select value={city} onChange={e=>setCity(e.target.value)}>{cities.map(c=><option key={c}>{c}</option>)}</select></div><div className="ads-filter-group"><b>Prix</b><div className="ads-price-inputs"><label>Min (FCFA)<input value={minPrice} onChange={e=>setMinPrice(e.target.value)} placeholder="Ex.: 50 000"/></label><label>Max (FCFA)<input value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} placeholder="Ex.: 50 000 000"/></label></div><div className="ads-range"><i/><i/></div></div><div className="ads-filter-group"><b>Date de publication</b><select value={date} onChange={e=>setDate(e.target.value)}><option>Toutes les dates</option><option>Aujourd’hui</option><option>Cette semaine</option><option>Ce mois-ci</option></select></div><button className="ads-apply" onClick={()=>setCategory('Toutes les annonces')}><SlidersHorizontal/>Appliquer les filtres</button><button className="ads-reset" onClick={()=>{setCategory('Toutes les annonces');setQuery('');setCity('Toutes les localités');setChosen([]);setDate('Toutes les dates');setMinPrice('');setMaxPrice('')}}>Réinitialiser</button></aside>
    <section className="ads-listings"><div className="ads-listing-toolbar"><b><strong>12 540</strong> annonces trouvées</b><div><label>Trier par :</label><select value={sort} onChange={e=>setSort(e.target.value)}><option>Plus récentes</option><option>Prix croissant</option><option>Prix décroissant</option></select><button className={view==='grid'?'selected':''} onClick={()=>setView('grid')} aria-label="Vue grille"><Grid2X2/></button><button className={view==='list'?'selected':''} onClick={()=>setView('list')} aria-label="Vue liste"><List/></button></div></div>
     <div className={view==='grid'?'ads-cards':'ads-cards list-view'}>{filtered.map(item=><article className="ads-card" key={item.id}><div className="ads-card-photo"><Image src={item.image} alt={item.title} fill sizes="(max-width:760px) 100vw, 30vw"/><span>{item.tag}</span><button onClick={()=>setFavorites(v=>v.includes(item.id)?v.filter(x=>x!==item.id):[...v,item.id])} aria-label="Ajouter aux favoris" className={favorites.includes(item.id)?'fav':''}><Heart fill={favorites.includes(item.id)?'currentColor':'none'}/></button></div><div className="ads-card-body"><h3>{item.title}</h3><p><MapPin/>{item.place}</p><b className="ads-price">{item.price}</b><div className="ads-card-bottom"><span><Clock3/>{item.time}</span><Link href={item.href} aria-label={`Voir ${item.title}`}><ArrowRight/></Link></div></div></article>)}</div>
     {filtered.length===0&&<div className="ads-empty">Aucune annonce ne correspond à votre recherche. Modifiez vos filtres.</div>}
     <div className="ads-pagination"><button disabled>« précédente</button><button className="current">1</button><button>2</button><button>3</button><button>4</button><button>5</button><span>…</span><button>1254</button><button>Suivante »</button></div>
    </section>
   </div>
  </div>
  <SiteFooter/>
 </main>
}
