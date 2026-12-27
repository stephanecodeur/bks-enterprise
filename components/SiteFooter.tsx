import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Phone, Mail, Globe, Facebook, Linkedin, Instagram, Youtube } from 'lucide-react'
export default function SiteFooter(){return <footer className="bks-reference-footer">
 <div className="bks-reference-footer-main">
  <div className="bks-reference-brand"><Link href="/" className="bks-reference-footer-logo"><Image src="/images/logo.jpg" alt="BKS ENTREPRISE" fill sizes="160px"/></Link><p>BKS ENTREPRISE est une plateforme multiservices qui facilite la mise en relation entre particuliers, professionnels et entreprises en Côte d’Ivoire et en Afrique.</p><div className="bks-reference-social"><a href="#" aria-label="Facebook"><Facebook/></a><a href="#" aria-label="LinkedIn"><Linkedin/></a><a href="#" aria-label="Instagram"><Instagram/></a><a href="#" aria-label="YouTube"><Youtube/></a></div></div>
  <div><h4>Liens rapides</h4><Link href="/">Accueil</Link><Link href="/a-propos">À propos</Link><Link href="/services">Nos services</Link><Link href="/services">Annonces</Link><Link href="/contact">Contact</Link></div>
  <div><h4>Catégories populaires</h4><Link href="/immobilier">Immobilier</Link><Link href="/automobile">Automobile</Link><Link href="/offres-emploi">Emploi</Link><Link href="/placement-personnel">Placement personnel</Link><Link href="/bureautique">Bureautique</Link><Link href="/services">Entreprises</Link></div>
  <div><h4>Assistance</h4><Link href="/contact">Centre d’aide</Link><Link href="/contact">Conditions d’utilisation</Link><Link href="/contact">Politique de confidentialité</Link><Link href="/contact">FAQ</Link></div>
  <div><h4>Contactez-nous</h4><span><MapPin/>Abidjan, Côte d’Ivoire</span><a href="tel:+2250707557173"><Phone/>+225 07 07 55 71 73</a><a href="mailto:contact@bksentreprise.com"><Mail/>contact@bksentreprise.com</a><span><Globe/>www.bksentreprise.com</span></div>
 </div>
 <div className="bks-reference-footer-bottom"><span>© 2026 BKS ENTREPRISE. Tous droits réservés.</span><span className="bks-reference-payments"><b>Moov Money</b><b>MTN MoMo</b><b>Orange Money</b><b>VISA</b><b>Mastercard</b></span></div>
 </footer>}
