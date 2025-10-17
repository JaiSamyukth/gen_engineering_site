'use client'

import { use } from 'react'
import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'
import Button from '@/components/Button'

const serviceData: Record<string, any> = {
  '1': {
    title: 'Architecture Design',
    subtitle: 'Creating Innovative Spaces',
    description: 'Our architecture design service brings your vision to life with innovative and functional designs. We specialize in creating spaces that are not only aesthetically pleasing but also practical and sustainable.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&h=600&fit=crop',
    features: [
      'Custom Residential Design',
      'Commercial Architecture',
      '3D Visualization',
      'Site Analysis',
      'Sustainable Design',
      'Interior Space Planning'
    ],
    details: [
      {
        title: 'Our Approach',
        content: 'We begin every project with a thorough understanding of your needs and aspirations. Our team of experienced architects works closely with you throughout the design process, ensuring that every detail aligns with your vision.'
      },
      {
        title: 'Design Process',
        content: 'From initial concept sketches to detailed construction documents, we handle every phase of the architectural design process. We use the latest technology and software to create accurate, detailed plans and stunning 3D visualizations.'
      },
      {
        title: 'Sustainability',
        content: 'Environmental responsibility is at the core of our design philosophy. We incorporate sustainable practices and materials to create buildings that are energy-efficient and environmentally friendly.'
      }
    ]
  },
  '2': {
    title: 'Engineering Solutions',
    subtitle: 'Precision Engineering Excellence',
    description: 'Comprehensive engineering services that ensure your project is structurally sound, efficient, and built to last. Our team of professional engineers provides expertise across all engineering disciplines.',
    image: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=1200&h=600&fit=crop',
    features: [
      'Structural Engineering',
      'MEP Systems Design',
      'Civil Engineering',
      'Geotechnical Analysis',
      'Load Calculations',
      'Building Code Compliance'
    ],
    details: [
      {
        title: 'Structural Integrity',
        content: 'Our structural engineers ensure that every building is designed to withstand environmental stresses and provide long-term safety and stability.'
      },
      {
        title: 'MEP Excellence',
        content: 'We design efficient mechanical, electrical, and plumbing systems that optimize building performance while minimizing operational costs.'
      },
      {
        title: 'Quality Assurance',
        content: 'Rigorous quality control processes ensure that all engineering designs meet or exceed industry standards and building codes.'
      }
    ]
  },
  'single': {
    title: 'Construction Management',
    subtitle: 'Managing Your Project to Success',
    description: 'Professional construction management services that ensure your project is completed on time, within budget, and to the highest quality standards.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&h=600&fit=crop',
    features: [
      'Project Planning',
      'Budget Control',
      'Schedule Management',
      'Quality Assurance',
      'Safety Management',
      'Vendor Coordination'
    ],
    details: [
      {
        title: 'Strategic Planning',
        content: 'We develop comprehensive project plans that outline every phase of construction, from pre-construction to final completion.'
      },
      {
        title: 'Cost Management',
        content: 'Our experienced team carefully manages project budgets, identifying cost-saving opportunities without compromising quality.'
      },
      {
        title: 'Quality Control',
        content: 'Regular inspections and quality checks ensure that all work meets our high standards and your expectations.'
      }
    ]
  }
}

export default function SingleServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const service = serviceData[id] || serviceData['single']

  return (
    <>
      <section className="relative bg-primary dotted-pattern py-32 pt-40">
        <div className="container-custom">
          <AnimatedSection className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">{service.title}</h1>
            <p className="text-2xl text-accent">{service.subtitle}</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl mb-16">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
              />
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <AnimatedSection delay={0.2}>
                <h2 className="text-3xl font-bold mb-6">Service Overview</h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
              </AnimatedSection>

              {service.details.map((detail: any, index: number) => (
                <AnimatedSection key={detail.title} delay={0.3 + index * 0.1}>
                  <h3 className="text-2xl font-bold mb-4 mt-8">{detail.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{detail.content}</p>
                </AnimatedSection>
              ))}
            </div>

            <div>
              <AnimatedSection delay={0.4}>
                <div className="bg-gray-50 p-8 rounded-lg sticky top-24">
                  <h3 className="text-2xl font-bold mb-6">Key Features</h3>
                  <ul className="space-y-4 mb-8">
                    {service.features.map((feature: string) => (
                      <li key={feature} className="flex items-start">
                        <span className="text-accent mr-3 mt-1">✓</span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button href="/contact" className="w-full">
                    Request Quote
                  </Button>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <AnimatedSection className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Contact our team today to discuss how we can help with your project
            </p>
            <Button href="/contact">Contact Us</Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
