'use client'

import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'
import Button from '@/components/Button'
import Counter from '@/components/Counter'

export default function Home4Page() {
  const benefits = [
    {
      icon: '📋',
      title: 'General Contracting',
      description: 'Complete project management and execution from start to finish',
    },
    {
      icon: '🔧',
      title: 'Building Repair',
      description: 'Expert renovation and restoration services for all structures',
    },
    {
      icon: '🏗️',
      title: 'Civil Engineering',
      description: 'Advanced engineering solutions for complex infrastructure projects',
    },
  ]

  const projects = [
    {
      title: 'Modern Office Complex',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    },
    {
      title: 'Luxury Residential Tower',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
    },
    {
      title: 'Infrastructure Development',
      category: 'Infrastructure',
      image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop',
    },
  ]

  return (
    <>
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&h=1080&fit=crop"
            alt="Construction site"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-primary/80" />
        </div>

        <div className="relative container-custom text-white">
          <AnimatedSection>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              We're World's Leading<br />Industry Corporation
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl">
              Delivering excellence in construction and engineering solutions for over two decades
            </p>
            <Button href="/contact">Learn more</Button>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              The <span className="text-accent">Facts</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our proven track record speaks for itself
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <AnimatedSection delay={0.2}>
              <div className="text-center p-8 bg-gradient-to-br from-accent to-orange-600 text-white rounded-lg">
                <h3 className="text-6xl font-bold mb-2">
                  <Counter from={0} to={250} />+
                </h3>
                <p className="text-lg">Completed Projects</p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <div className="text-center p-8 bg-gradient-to-br from-primary to-blue-900 text-white rounded-lg">
                <h3 className="text-6xl font-bold mb-2">
                  <Counter from={0} to={180} />+
                </h3>
                <p className="text-lg">Happy Clients</p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.4}>
              <div className="text-center p-8 bg-gradient-to-br from-accent to-orange-600 text-white rounded-lg">
                <h3 className="text-6xl font-bold mb-2">
                  <Counter from={0} to={95} />+
                </h3>
                <p className="text-lg">Awesome Awards</p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.5}>
              <div className="text-center p-8 bg-gradient-to-br from-primary to-blue-900 text-white rounded-lg">
                <h3 className="text-6xl font-bold mb-2">
                  <Counter from={0} to={75} />+
                </h3>
                <p className="text-lg">Qualified Contractors</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop"
                  alt="About us"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <h2 className="text-4xl font-bold mb-6">
                We Are Focused On <span className="text-accent">Building Innovation</span>
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                With over 20 years of experience in the construction industry, we have built a reputation 
                for excellence and innovation. Our team of skilled professionals is committed to delivering 
                projects that exceed expectations.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We combine traditional craftsmanship with modern technology to create structures that are 
                not only beautiful but also sustainable and efficient.
              </p>
              <Button href="/about">Discover More</Button>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="section-padding bg-primary text-white">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Benefits</h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Why choose us for your next construction project
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <AnimatedSection key={benefit.title} delay={index * 0.1}>
                <div className="text-center p-8 bg-white/10 rounded-lg backdrop-blur-sm hover:bg-white/20 transition-colors">
                  <div className="text-6xl mb-4">{benefit.icon}</div>
                  <h3 className="text-2xl font-bold mb-4">{benefit.title}</h3>
                  <p className="text-gray-300">{benefit.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Projects</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Showcasing our creativity and skill through completed works
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <AnimatedSection key={project.title} delay={index * 0.1}>
                <div className="group relative overflow-hidden rounded-lg shadow-lg">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex flex-col justify-end p-6">
                    <span className="text-accent text-sm mb-2">{project.category}</span>
                    <h3 className="text-white text-2xl font-bold">{project.title}</h3>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.5} className="text-center mt-12">
            <Button href="/projects">View All Projects</Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
