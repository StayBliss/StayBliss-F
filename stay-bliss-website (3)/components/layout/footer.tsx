import Link from 'next/link'
import { Building2, Laptop, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">
              Stay <span className="text-accent">Bliss</span>
            </h3>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Votre partenaire de confiance pour la gestion immobilière et les solutions IT professionnelles.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 flex items-center gap-2">
              <Building2 size={18} />
              Conciergerie
            </h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="#conciergerie" className="hover:text-accent transition-colors">Nos packs</Link></li>
              <li><Link href="#conciergerie" className="hover:text-accent transition-colors">Location journalière</Link></li>
              <li><Link href="#conciergerie" className="hover:text-accent transition-colors">Gestion complète</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 flex items-center gap-2">
              <Laptop size={18} />
              IT Solutions
            </h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="#it-solutions" className="hover:text-accent transition-colors">Nos projets</Link></li>
              <li><Link href="#it-solutions" className="hover:text-accent transition-colors">Services IT</Link></li>
              <li><Link href="#contact" className="hover:text-accent transition-colors">Demander un devis</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 flex-shrink-0" />
                <a href="mailto:contact@staybliss.ma" className="hover:text-accent transition-colors">
                  contact@staybliss.ma
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 flex-shrink-0" />
                <a href="tel:+212661868253" className="hover:text-accent transition-colors">
                  06.61.86.82.53
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>Casablanca, Maroc</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60">
          <p>&copy; {currentYear} Stay Bliss. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
