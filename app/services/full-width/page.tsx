'use client'

import Image from 'next/image'
import Link from 'next/link'
import AnimatedSection from '@/components/AnimatedSection'
import Button from '@/components/Button'

const services = [
  {
    id: 1,
    title: 'Architecture Design',
    description: 'Expert architectural design services for residential and commercial projects. Our team of experienced architects creates innovative and functional designs that meet your specific requirements.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&h=600&fit=crop',
    features: ['3D Modeling', 'Blueprint Design', 'Site Planning', 'Consultation']
  },
  {
    id: 2,
    title: 'Engineering Solutions',
    description: 'Comprehensive engineering services for structural and mechanical systems. We provide detailed engineering analysis and solutions for all types of construction projects.',
    image: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=1200&h=600&fit=crop',
    features: ['Structural Analysis', 'MEP Design', 'Sustainability', 'Code Compliance']
  },
  {
    id: 3,
    title: 'Construction Management',
    description: 'Professional construction management from planning to completion. Our experienced team ensures your project is delivered on time and within budget.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&h=600&fit=crop',
    features: ['Project Planning', 'Budget Management', 'Quality Control', 'Safety Management']
  },
]

export default function ServicesFullWidthPage() {
  return (
    <>
      <section className="relative bg-primary dotted-pattern py-32 pt-40">
        <div className="container-custom">
          <AnimatedSection className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Full-width service presentation with detailed information
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => (
              <AnimatedSection key={service.id} delay={index * 0.2}>
                <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
                  <div className="flex-1">
                    <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-4xl font-bold mb-6">{service.title}</h2>
                    <p className="text-lg text-gray-600 mb-8">{service.description}</p>
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center">
                          <span className="text-accent mr-2">✓</span>
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button href={`/services/${service.id}`} variant="outline">
                      View Details
                    </Button>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-primary dotted-pattern">
        <div className="container-custom">
          <AnimatedSection className="text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Need Professional Construction Services?
            </h2>
            <Button href="/contact">Contact Us Today</Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
