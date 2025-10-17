'use client'

import Image from 'next/image'
import Link from 'next/link'
import AnimatedSection from '@/components/AnimatedSection'
import Button from '@/components/Button'

const projects = [
  {
    id: 1,
    title: 'Modern Office Complex',
    category: 'Commercial',
    location: 'New York, NY',
    date: '2024',
    description: 'A state-of-the-art office complex featuring sustainable design and modern amenities. This project showcases our expertise in creating functional and aesthetically pleasing commercial spaces.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    stats: { area: '50,000 sq ft', floors: '15', duration: '18 months' }
  },
  {
    id: 2,
    title: 'Luxury Residential Tower',
    category: 'Residential',
    location: 'Miami, FL',
    date: '2023',
    description: 'An upscale residential development featuring premium finishes and oceanfront views. This project demonstrates our capability in delivering high-end residential solutions.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
    stats: { area: '75,000 sq ft', floors: '25', duration: '24 months' }
  },
  {
    id: 3,
    title: 'City Bridge Construction',
    category: 'Infrastructure',
    location: 'San Francisco, CA',
    date: '2023',
    description: 'A major infrastructure project connecting two city districts. This showcases our engineering excellence and project management capabilities.',
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop',
    stats: { area: '2,500 ft', floors: 'N/A', duration: '30 months' }
  },
]

export default function ProjectsListPage() {
  return (
    <>
      <section className="relative bg-primary dotted-pattern py-32 pt-40">
        <div className="container-custom">
          <AnimatedSection className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Projects List</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Detailed view of our portfolio projects
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-16">
            {projects.map((project, index) => (
              <AnimatedSection key={project.id} delay={index * 0.2}>
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <Link href={`/projects/${project.id}`}>
                      <div className="relative aspect-video rounded-lg overflow-hidden shadow-xl group">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </Link>
                  </div>
                  <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <span className="inline-block px-4 py-1 bg-accent text-white text-sm rounded-full mb-4">
                      {project.category}
                    </span>
                    <h2 className="text-4xl font-bold mb-4">{project.title}</h2>
                    <div className="flex items-center text-gray-600 mb-4">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      {project.location}
                      <span className="mx-3">•</span>
                      <span>{project.date}</span>
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Area</p>
                        <p className="font-semibold">{project.stats.area}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Floors</p>
                        <p className="font-semibold">{project.stats.floors}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Duration</p>
                        <p className="font-semibold">{project.stats.duration}</p>
                      </div>
                    </div>
                    <Button href={`/projects/${project.id}`} variant="outline">
                      View Details
                    </Button>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
