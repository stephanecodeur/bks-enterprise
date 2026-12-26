'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import {
  Search, SlidersHorizontal, MapPin, BedDouble, Bath, Maximize2,
  Heart, CalendarDays, Eye, Grid2X2, List, Home, Building2,
  ShieldCheck, Headphones, Handshake, ChevronDown, RotateCcw
} from 'lucide-react'

type Property = {
  id: number; title: string; location: string; type: string; status: 'Location' | 'Vente'
  price: number; priceLabel: string; rooms: number; baths: number; area: number
  image: string; imagePosition?: string; badge: string
}

const properties: Property[] = [
  { id: 1, title: 'Villa moderne avec piscine', location: 'Cocody, Abidjan', type: 'Villa', status: 'Location', price: 1500000, priceLabel: '1 500 000 FCFA / mois', rooms: 5, baths: 5, area: 450, image: '/images/real-estate-villa.png', badge: 'À louer' },
  { id: 2, title: 'Maison duplex haut standing', location: 'Angré, Abidjan', type: 'Maison', status: 'Vente', price: 120000000, priceLabel: '120 000 000 FCFA', rooms: 4, baths: 4, area: 350, image: '/images/real-estate-villa.png', imagePosition: 'center 45%', badge: 'À vendre' },
  { id: 3, title: 'Appartement standing', location: 'Plateau, Abidjan', type: 'Appartement', status: 'Location', price: 750000, priceLabel: '750 000 FCFA / mois', rooms: 3, baths: 3, area: 120, image: '/images/real-estate-office.png', badge: 'À louer' },
  { id: 4, title: 'Terrain résidentiel de 600 m²', location: 'Anyama, Abidjan', type: 'Terrain', status: 'Vente', price: 45000000, priceLabel: '45 000 000 FCFA', rooms: 0, baths: 0, area: 600, image: '/images/real-estate-apartment.png', imagePosition: 'left center', badge: 'À vendre' },
]

const tabs = [
  { label: 'Tous les biens', value: 'Tous', count: 248 },
  { label: 'Location', value: 'Location', count: 124 },
  { label: 'Vente', value: 'Vente', count: 98 },
  { label: 'Terrains', value: 'Terrain', count: 26 },
  { label: 'Construction', value: 'Construction', count: 12 },
]

export default function ImmobilierPage() {
  const [activeTab, setActiveTab] = useState('Tous')
  const [type, setType] = useState('Tous les types')
  const [location, setLocation] = useState('Toutes les communes')
  const [budget, setBudget] = useState(150000000)
  const [surface, setSurface] = useState('Toutes les surfaces')
  const [rooms, setRooms] = useState('Toutes les pièces')
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState<number[]>([])
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => properties.filter((p) => {
    const matchesTab = activeTab === 'Tous' || p.status === activeTab || p.type === activeTab
    const matchesType = type === 'Tous les types' || p.type === type
    const matchesLocation = location === 'Toutes les communes' || p.location.toLowerCase().includes(location.toLowerCase())
    const matchesBudget = p.price <= budget
    const matchesSurface = surface === 'Toutes les surfaces' || (surface === 'Moins de 150 m²' ? p.area < 150 : surface === '150 à 400 m²' ? p.area >= 150 && p.area <= 400 : p.area > 400)
    const matchesRooms = rooms === 'Toutes les pièces' || p.rooms >= Number(rooms)
    const matchesQuery = !query || `${p.title} ${p.location} ${p.type}`.toLowerCase().includes(query.toLowerCase())
    return matchesTab && matchesType && matchesLocation && matchesBudget && matchesSurface && matchesRooms && matchesQuery
  }), [activeTab, type, location, budget, surface, rooms, query])

  function resetFilters() {
    setActiveTab('Tous'); setType('Tous les types'); setLocation('Toutes les communes')
    setBudget(150000000); setSurface('Toutes les surfaces'); setRooms('Toutes les pièces'); setQuery('')
  }

  return <main id="top" className="page-wrap property-page">
    <SiteHeader />
    <section className="property-hero">
      <div className="property-hero-copy">
        <div className="property-kicker"><Home size={19}/> Votre projet immobilier</div>
        <h1>Immobilier</h1>
        <p>Trouvez le bien idéal avec <strong>BKS ENTREPRISE</strong></p>
        <span>Location · Vente · Gestion · Aménagement</span>
      </div>
      <div className="property-hero-photo"><Image src="/images/real-estate-villa.png" alt="Villa contemporaine dans un cadre verdoyant" fill priority sizes="(max-width: 760px) 100vw, 65vw" /></div>
    </section>

    <section className="property-workspace">
      <aside className={`property-filters ${showFilters ? 'filters-open' : ''}`}>
        <div className="filter-heading"><SlidersHorizontal size={17}/> Recherche avancée</div>
        <label>Type de bien<select value={type} onChange={e => setType(e.target.value)}><option>Tous les types</option><option>Villa</option><option>Maison</option><option>Appartement</option><option>Terrain</option></select></label>
        <label>Localisation<select value={location} onChange={e => setLocation(e.target.value)}><option>Toutes les communes</option><option>Cocody</option><option>Angré</option><option>Plateau</option><option>Anyama</option></select></label>
        <label>Prix maximum (FCFA)<div className="budget-value">{budget.toLocaleString('fr-FR')} FCFA</div><input className="range-input" type="range" min="500000" max="150000000" step="500000" value={budget} onChange={e => setBudget(Number(e.target.value))}/><div className="range-labels"><span>500 000</span><span>150 millions +</span></div></label>
        <label>Surface<select value={surface} onChange={e => setSurface(e.target.value)}><option>Toutes les surfaces</option><option>Moins de 150 m²</option><option>150 à 400 m²</option><option>Plus de 400 m²</option></select></label>
        <label>Nombre de pièces<select value={rooms} onChange={e => setRooms(e.target.value)}><option>Toutes les pièces</option><option value="1">1 pièce et +</option><option value="2">2 pièces et +</option><option value="3">3 pièces et +</option><option value="4">4 pièces et +</option><option value="5">5 pièces et +</option></select></label>
        <button className="filter-submit" onClick={() => setShowFilters(false)}><Search size={16}/> Afficher les résultats</button>
        <button className="filter-reset" onClick={resetFilters}><RotateCcw size={13}/> Réinitialiser les filtres</button>
        <div className="property-help"><Image src="/images/real-estate-villa.png" alt="Maison contemporaine" fill sizes="220px"/><div><b>Votre projet immobilier, notre priorité !</b><span>Un conseiller vous accompagne à chaque étape.</span></div></div>
      </aside>

      <div className="property-results">
        <div className="property-search-mobile"><button onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={16}/> Filtres</button><div className="property-search-input"><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher un bien, une ville..."/><Search size={17}/></div></div>
        <div className="property-toolbar">
          <div className="property-tabs">{tabs.map(tab => <button key={tab.value} className={activeTab === tab.value ? 'active' : ''} onClick={() => setActiveTab(tab.value)}>{tab.label} <span>({tab.count})</span></button>)}</div>
          <div className="property-sort"><label>Trier par <select aria-label="Trier les annonces"><option>Plus récents</option><option>Prix croissant</option><option>Prix décroissant</option><option>Surface</option></select></label><button className={view==='grid'?'view-active':''} onClick={() => setView('grid')} aria-label="Affichage en grille"><Grid2X2 size={17}/></button><button className={view==='list'?'view-active':''} onClick={() => setView('list')} aria-label="Affichage en liste"><List size={18}/></button></div>
        </div>
        <div className="property-search-desktop"><div><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher par nom de bien, commune ou quartier..."/></div><span>{filtered.length} biens affichés</span></div>
        {filtered.length ? <div className={`property-card-grid ${view==='list'?'list-view':''}`}>
          {filtered.map(p => <article className="property-card" key={p.id}>
            <div className="property-card-photo"><Image src={p.image} alt={p.title} fill sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 25vw" style={{objectPosition:p.imagePosition || 'center'}}/><span className={`property-badge ${p.status==='Vente'?'sale':''}`}>{p.badge}</span><button className={`favorite ${favorites.includes(p.id)?'is-favorite':''}`} onClick={() => setFavorites(old => old.includes(p.id)?old.filter(x=>x!==p.id):[...old,p.id])} aria-label="Ajouter aux favoris"><Heart size={19} fill={favorites.includes(p.id)?'currentColor':'none'}/></button></div>
            <div className="property-card-body"><h2>{p.title}</h2><p className="property-location"><MapPin size={14}/>{p.location}</p><div className="property-specs">{p.rooms>0&&<span><BedDouble size={15}/>{p.rooms} ch.</span>}{p.baths>0&&<span><Bath size={15}/>{p.baths} sdb</span>}<span><Maximize2 size={14}/>{p.area} m²</span></div><strong className="property-price">{p.priceLabel}</strong><div className="property-card-actions"><Link href={`/immobilier/${p.id}`}><Eye size={14}/> Voir détails</Link><Link href={`/contact?objet=visite&bien=${p.id}`} className="visit-link"><CalendarDays size={14}/> Demande de visite</Link></div></div>
          </article>)}
        </div> : <div className="property-empty"><Building2 size={36}/><h3>Aucun bien ne correspond à votre recherche</h3><p>Essayez d’élargir vos critères ou de réinitialiser les filtres.</p><button onClick={resetFilters}>Réinitialiser la recherche</button></div>}
        <div className="property-benefits"><div><Home/><b>Une large sélection</b><span>de biens immobiliers</span></div><div><ShieldCheck/><b>Des transactions</b><span>sécurisées</span></div><div><Headphones/><b>Un accompagnement</b><span>personnalisé</span></div><div><Handshake/><b>Votre satisfaction,</b><span>notre engagement</span></div></div>
      </div>
    </section>
    <SiteFooter />
  </main>
}
