'use client'

import Image from 'next/image'
import AnimatedSection from '@/components/AnimatedSection'
import Counter from '@/components/Counter'
import Button from '@/components/Button'

const team = [
  {
    name: 'John Anderson',
    role: 'CEO & Founder',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
  },
  {
    name: 'Sarah Mitchell',
    role: 'Chief Architect',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
  },
  {
    name: 'Michael Chen',
    role: 'Engineering Director',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Project Manager',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="relative bg-primary dotted-pattern py-32 pt-40">
        <div className="container-custom">
          <AnimatedSection className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About Dustro</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Building excellence since 2005
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
            <AnimatedSection>
              <div className="relative aspect-square rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=800&fit=crop"
                  alt="About Dustro"
                  fill
                  className="object-cover"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <h2 className="text-4xl font-bold mb-6">
                We Build Your <span className="text-accent">Dream Projects</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                For over 15 years, Dustro has been at the forefront of construction and architecture innovation. 
                We specialize in creating spaces that inspire, function seamlessly, and stand the test of time.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our team of experienced professionals brings together expertise in architecture, engineering, 
                and construction management to deliver projects that exceed expectations.
              </p>
              <Button href="/contact">Get In Touch</Button>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center mb-24">
            <AnimatedSection delay={0.2}>
              <h3 className="text-5xl font-bold text-accent mb-2">
                <Counter from={0} to={500} />+
              </h3>
              <p className="text-gray-600">Projects Completed</p>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <h3 className="text-5xl font-bold text-accent mb-2">
                <Counter from={0} to={50} />+
              </h3>
              <p className="text-gray-600">Expert Team</p>
            </AnimatedSection>
            <AnimatedSection delay={0.4}>
              <h3 className="text-5xl font-bold text-accent mb-2">
                <Counter from={0} to={15} />+
              </h3>
              <p className="text-gray-600">Years Experience</p>
            </AnimatedSection>
            <AnimatedSection delay={0.5}>
              <h3 className="text-5xl font-bold text-accent mb-2">
                <Counter from={0} to={98} />%
              </h3>
              <p className="text-gray-600">Client Satisfaction</p>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.3} className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 mb-24">
            <AnimatedSection delay={0.4}>
              <div className="bg-gray-50 p-8 rounded-lg text-center">
                <div className="text-5xl mb-4">🎯</div>
                <h3 className="text-2xl font-bold mb-4">Excellence</h3>
                <p className="text-gray-600">
                  We strive for perfection in every project, delivering quality that exceeds industry standards.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.5}>
              <div className="bg-gray-50 p-8 rounded-lg text-center">
                <div className="text-5xl mb-4">🤝</div>
                <h3 className="text-2xl font-bold mb-4">Integrity</h3>
                <p className="text-gray-600">
                  Honest communication and transparent practices build lasting relationships with our clients.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.6}>
              <div className="bg-gray-50 p-8 rounded-lg text-center">
                <div className="text-5xl mb-4">🌱</div>
                <h3 className="text-2xl font-bold mb-4">Sustainability</h3>
                <p className="text-gray-600">
                  Environmental responsibility guides our design decisions and construction practices.
                </p>
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.3} className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              The talented professionals behind our success
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <AnimatedSection key={member.name} delay={0.4 + index * 0.1}>
                <div className="group">
                  <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg mb-4">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-accent">{member.role}</p>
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
              Ready to Work With Us?
            </h2>
            <Button href="/contact">Start Your Project</Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
