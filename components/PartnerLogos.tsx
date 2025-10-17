import AnimatedSection from './AnimatedSection'

const partners = [
  { name: 'Partner 1' },
  { name: 'Partner 2' },
  { name: 'Partner 3' },
  { name: 'Partner 4' },
  { name: 'Partner 5' },
  { name: 'Partner 6' },
]

const PartnerLogos = () => {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Trusted By Industry Leaders</h2>
          <p className="text-gray-600">We're proud to work with these amazing companies</p>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner, index) => (
            <AnimatedSection key={partner.name} delay={index * 0.1}>
              <div className="flex items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow grayscale hover:grayscale-0">
                <div className="text-4xl font-bold text-gray-300">{partner.name}</div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PartnerLogos
