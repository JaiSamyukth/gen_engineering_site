'use client'

import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'
import Button from '@/components/Button'
import Counter from '@/components/Counter'
import ProgressBar from '@/components/ProgressBar'

export default function Home2Page() {
  const services = [
    {
      icon: '🔧',
      title: 'Contemporary Build',
      description: 'Modern construction techniques for contemporary structures'
    },
    {
      icon: '✏️',
      title: 'Repair & Design',
      description: 'Expert renovation and design services for all projects'
    },
    {
      icon: '🏗️',
      title: 'Full Construction',
      description: 'Complete construction management from start to finish'
    },
  ]

  return (
    <>
      <section className="relative min-h-screen flex items-center bg-white pt-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6">
                Build Your<br />Future Today
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                In id enim odio. Nunc aliquet diam tortor, at venenatis urna sagittis non. 
                Suspendisse sodales nulla sit amet sem condimentum, ac euismod nibh elementum. 
                Praesent eu urna at sem sodales venenatis.
              </p>
              <Button href="/contact">Learn more</Button>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="relative aspect-square rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=800&fit=crop"
                  alt="Modern construction"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <AnimatedSection key={service.title} delay={index * 0.1}>
                <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                  <div className="text-6xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection delay={0.3}>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=600&fit=crop"
                  alt="Construction team"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <h2 className="text-4xl font-bold mb-6">Our Skills & Expertise</h2>
              <p className="text-gray-600 mb-8">
                With decades of combined experience, our team delivers exceptional results across all construction disciplines.
              </p>
              <ProgressBar skill="Construction" percentage={100} delay={0.5} />
              <ProgressBar skill="Architecture" percentage={85} delay={0.7} />
              <ProgressBar skill="Engineering" percentage={90} delay={0.9} />
              <ProgressBar skill="Project Management" percentage={95} delay={1.1} />
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="section-padding bg-primary text-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <AnimatedSection delay={0.2}>
              <h3 className="text-6xl font-bold text-accent mb-2">
                <Counter from={0} to={145} />+
              </h3>
              <p className="text-gray-300">Completed Projects</p>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <h3 className="text-6xl font-bold text-accent mb-2">
                <Counter from={0} to={50} />+
              </h3>
              <p className="text-gray-300">Expert Team</p>
            </AnimatedSection>
            <AnimatedSection delay={0.4}>
              <h3 className="text-6xl font-bold text-accent mb-2">
                <Counter from={0} to={20} />+
              </h3>
              <p className="text-gray-300">Years Experience</p>
            </AnimatedSection>
            <AnimatedSection delay={0.5}>
              <h3 className="text-6xl font-bold text-accent mb-2">
                <Counter from={0} to={98} />%
              </h3>
              <p className="text-gray-300">Client Satisfaction</p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Contact us today to discuss your construction needs and get a free consultation
            </p>
            <Button href="/contact">Get In Touch</Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
