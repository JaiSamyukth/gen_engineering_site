'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import AnimatedSection from '@/components/AnimatedSection'
import { motion, AnimatePresence } from 'framer-motion'

const allProjects = [
  {
    id: 1,
    title: 'Modern Office Complex',
    category: 'commercial',
    location: 'New York, NY',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
  },
  {
    id: 2,
    title: 'Luxury Residential Tower',
    category: 'residential',
    location: 'Miami, FL',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
  },
  {
    id: 3,
    title: 'Shopping Mall Renovation',
    category: 'commercial',
    location: 'Los Angeles, CA',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&h=600&fit=crop',
  },
  {
    id: 4,
    title: 'City Bridge Construction',
    category: 'infrastructure',
    location: 'San Francisco, CA',
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop',
  },
  {
    id: 5,
    title: 'Corporate Headquarters',
    category: 'commercial',
    location: 'Chicago, IL',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop',
  },
  {
    id: 6,
    title: 'Waterfront Development',
    category: 'mixed-use',
    location: 'Seattle, WA',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
  },
  {
    id: 7,
    title: 'Suburban Home',
    category: 'residential',
    location: 'Austin, TX',
    image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&h=600&fit=crop',
  },
  {
    id: 8,
    title: 'Highway Expansion',
    category: 'infrastructure',
    location: 'Denver, CO',
    image: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800&h=600&fit=crop',
  },
]

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'residential', label: 'Residential' },
  { id: 'infrastructure', label: 'Infrastructure' },
  { id: 'mixed-use', label: 'Mixed-Use' },
]

export default function ProjectsFilterPage() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredProjects = activeFilter === 'all' 
    ? allProjects 
    : allProjects.filter(p => p.category === activeFilter)

  return (
    <>
      <section className="relative bg-primary dotted-pattern py-32 pt-40">
        <div className="container-custom">
          <AnimatedSection className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Filter Projects</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Browse our projects by category
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection className="mb-12">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveFilter(category.id)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    activeFilter === category.id
                      ? 'bg-accent text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </AnimatedSection>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project) => (
                <Link key={project.id} href={`/projects/${project.id}`}>
                  <div className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer">
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300"></div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <span className="inline-block px-3 py-1 bg-accent text-sm rounded-full mb-3 capitalize">
                        {project.category.replace('-', ' ')}
                      </span>
                      <h3 className="text-2xl font-bold mb-2 group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-300 flex items-center">
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        {project.location}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
