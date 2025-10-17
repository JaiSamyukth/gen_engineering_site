'use client'

import Image from 'next/image'
import Link from 'next/link'
import AnimatedSection from '@/components/AnimatedSection'
import Button from '@/components/Button'

const services = [
  {
    id: 1,
    title: 'Architecture Design',
    description: 'Expert architectural design services for residential and commercial projects.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&h=400&fit=crop',
    icon: '🏛️'
  },
  {
    id: 2,
    title: 'Engineering Solutions',
    description: 'Comprehensive engineering services for structural and mechanical systems.',
    image: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=600&h=400&fit=crop',
    icon: '⚙️'
  },
  {
    id: 3,
    title: 'Construction Management',
    description: 'Professional construction management from planning to completion.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=400&fit=crop',
    icon: '🏗️'
  },
  {
    id: 4,
    title: 'Real Estate Development',
    description: 'Full-service real estate development and property management.',
    image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&h=400&fit=crop',
    icon: '🏢'
  },
  {
    id: 5,
    title: 'Renovation Services',
    description: 'Complete renovation and remodeling for homes and businesses.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop',
    icon: '🔨'
  },
  {
    id: 6,
    title: 'Interior Design',
    description: 'Creative interior design solutions for modern living spaces.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&h=400&fit=crop',
    icon: '🎨'
  },
]

export default function ServicesPage() {
  return (
    <>
      <section className="relative bg-primary dotted-pattern py-32 pt-40">
        <div className="container-custom">
          <AnimatedSection className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive construction and architecture services tailored to your needs
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <AnimatedSection key={service.id} delay={index * 0.1}>
                <Link href={`/services/${service.id}`}>
                  <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/60 transition-all duration-300 flex items-center justify-center">
                        <span className="text-6xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          {service.icon}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 mb-4">{service.description}</p>
                      <span className="text-accent font-semibold group-hover:underline">
                        Learn More →
                      </span>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <AnimatedSection className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Contact us today to discuss your construction and architecture needs
            </p>
            <Button href="/contact">Get In Touch</Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
