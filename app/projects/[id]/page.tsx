'use client'

import { use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import AnimatedSection from '@/components/AnimatedSection'
import Button from '@/components/Button'

const projectData: Record<string, any> = {
  '1': {
    title: 'Modern Office Complex',
    category: 'Commercial',
    location: 'New York, NY',
    date: '2024',
    client: 'Tech Corp International',
    description: 'A state-of-the-art office complex designed for a leading technology company. The building features sustainable design elements, modern amenities, and flexible workspaces that promote collaboration and productivity.',
    mainImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=600&h=400&fit=crop',
    ],
    details: {
      area: '50,000 sq ft',
      floors: '15 floors',
      duration: '18 months',
      budget: '$25M',
    },
    features: [
      'LEED Gold Certified',
      'Smart Building Technology',
      'Rooftop Garden',
      'Underground Parking',
      'Fitness Center',
      'Conference Facilities',
    ],
    challenge: 'The main challenge was to create a modern, efficient workspace while maintaining the historic character of the surrounding neighborhood.',
    solution: 'We designed a building that blends contemporary architecture with traditional elements, using materials and colors that complement the area.',
  },
  'single': {
    title: 'Luxury Residential Tower',
    category: 'Residential',
    location: 'Miami, FL',
    date: '2023',
    client: 'Ocean View Developers',
    description: 'An upscale residential development featuring premium finishes and stunning oceanfront views. This 25-story tower offers luxury living with world-class amenities and services.',
    mainImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=800&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1560184897-ae75f418493e?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&h=400&fit=crop',
    ],
    details: {
      area: '75,000 sq ft',
      floors: '25 floors',
      duration: '24 months',
      budget: '$45M',
    },
    features: [
      '120 Luxury Units',
      'Infinity Pool',
      'Private Beach Access',
      'Concierge Service',
      'Spa & Wellness Center',
      'Smart Home Integration',
    ],
    challenge: 'Maximizing ocean views for all units while ensuring structural integrity against hurricane-force winds.',
    solution: 'Advanced engineering techniques and strategic unit placement created panoramic views while exceeding all safety standards.',
  },
}

export default function SingleProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const project = projectData[id] || projectData['single']

  return (
    <>
      <section className="relative bg-primary dotted-pattern py-32 pt-40">
        <div className="container-custom">
          <AnimatedSection className="text-center text-white">
            <span className="inline-block px-4 py-2 bg-accent rounded-full text-sm mb-4">
              {project.category}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">{project.title}</h1>
            <p className="text-xl flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              {project.location}
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl mb-16">
              <Image
                src={project.mainImage}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-3 gap-12 mb-16">
            <div className="lg:col-span-2">
              <AnimatedSection delay={0.2}>
                <h2 className="text-3xl font-bold mb-6">Project Overview</h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {project.description}
                </p>

                <h3 className="text-2xl font-bold mb-4 mt-8">The Challenge</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{project.challenge}</p>

                <h3 className="text-2xl font-bold mb-4">Our Solution</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{project.solution}</p>
              </AnimatedSection>
            </div>

            <div>
              <AnimatedSection delay={0.4}>
                <div className="bg-gray-50 p-8 rounded-lg sticky top-24">
                  <h3 className="text-2xl font-bold mb-6">Project Details</h3>
                  <div className="space-y-4 mb-8">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Client</p>
                      <p className="font-semibold">{project.client}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Date</p>
                      <p className="font-semibold">{project.date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Area</p>
                      <p className="font-semibold">{project.details.area}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Duration</p>
                      <p className="font-semibold">{project.details.duration}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Budget</p>
                      <p className="font-semibold">{project.details.budget}</p>
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold mb-4">Key Features</h4>
                  <ul className="space-y-2 mb-8">
                    {project.features.map((feature: string) => (
                      <li key={feature} className="flex items-start">
                        <span className="text-accent mr-2">✓</span>
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button href="/contact" className="w-full">
                    Start Your Project
                  </Button>
                </div>
              </AnimatedSection>
            </div>
          </div>

          <AnimatedSection delay={0.6}>
            <h3 className="text-3xl font-bold mb-8">Project Gallery</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.gallery.map((image: string, index: number) => (
                <div key={index} className="relative aspect-video rounded-lg overflow-hidden shadow-lg group">
                  <Image
                    src={image}
                    alt={`${project.title} gallery ${index + 1}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.8} className="mt-16 text-center">
            <h3 className="text-2xl font-bold mb-4">Interested in a similar project?</h3>
            <p className="text-gray-600 mb-6">Contact us to discuss your construction needs</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button href="/contact">Get In Touch</Button>
              <Button href="/projects" variant="outline">View More Projects</Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
