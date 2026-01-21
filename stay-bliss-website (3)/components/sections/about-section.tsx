import { Building2, Laptop, Award, Users } from 'lucide-react'

export function AboutSection() {
  const features = [
    {
      icon: Building2,
      title: 'Conciergerie Premium',
      description: 'Gestion complète de vos biens en location journalière avec un service haut de gamme.',
    },
    {
      icon: Laptop,
      title: 'Solutions IT Sur Mesure',
      description: 'Développement web, applications mobiles, et consulting IT pour digitaliser votre entreprise.',
    },
    {
      icon: Award,
      title: 'Excellence & Fiabilité',
      description: 'Une approche professionnelle garantissant qualité et satisfaction à chaque projet.',
    },
    {
      icon: Users,
      title: 'Équipe Experte',
      description: 'Des spécialistes dévoués dans chaque domaine pour répondre à tous vos besoins.',
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-6 text-balance">
            Deux expertises, une vision commune
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Stay Bliss réunit le meilleur de deux mondes : la gestion immobilière premium et l'innovation technologique.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="text-accent" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
