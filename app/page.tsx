'use client'

import Image from 'next/image'
import Button from '@/components/Button'
import AnimatedSection from '@/components/AnimatedSection'
import Counter from '@/components/Counter'
import Testimonial from '@/components/Testimonial'
import PartnerLogos from '@/components/PartnerLogos'
import { motion } from 'framer-motion'

export default function Home() {
  const features = [
    {
      title: 'About Us',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=400&fit=crop'
    },
    {
      title: 'Projects Grid',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop'
    },
    {
      title: 'Projects List',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop'
    },
    {
      title: 'Projects Filter',
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&h=400&fit=crop'
    },
    {
      title: 'Projects Full Screen',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop'
    },
    {
      title: 'Single Projects',
      image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=600&h=400&fit=crop'
    },
    {
      title: 'Services',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop'
    },
    {
      title: 'Single Service',
      image: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=600&h=400&fit=crop'
    },
    {
      title: 'Our Team',
      image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&h=400&fit=crop'
    },
    {
      title: 'Get In Touch',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop'
    },
    {
      title: 'Contacts',
      image: 'https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=600&h=400&fit=crop'
    },
    {
      title: 'Pricing Tables',
      image: 'https://images.unsplash.com/photo-1460574283810-2aab119d8511?w=600&h=400&fit=crop'
    },
  ]

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center bg-primary dotted-pattern pt-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              Dustro
            </motion.h1>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-2xl md:text-3xl font-semibold mb-4"
            >
              Multi-Concept Construction
            </motion.h2>
            
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-xl md:text-2xl text-accent mb-8"
            >
              Elementor Template Kit
            </motion.h3>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-lg md:text-xl max-w-3xl mx-auto mb-12 text-gray-300"
            >
              Dustro is a multipurpose, professional, clean, creative, corporate, modern and easy to use
              Elementor Template Kit which is suitable for all areas
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <Button href="/contact">Purchase Now</Button>
            </motion.div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-white"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Awesome & Useful{' '}
              <span className="text-accent">Construction Template</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              It includes 4 homepage, various listing styles, and property layouts that allow you to build a perfect real estate site
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl mb-12">
              <Image
                src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&h=675&fit=crop"
                alt="Construction Site"
                fill
                className="object-cover"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.4} className="text-center">
            <Button href="/contact">Purchase Now</Button>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4">4</h2>
            <h3 className="text-3xl font-semibold mb-8">Beautiful Homes</h3>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              This construction industry template is designed for Architecture, Engineering, Building services, 
              Corporate construction, Private construction, Real estate, renovation, painting services, 
              and other construction-related services
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[1, 2, 3, 4].map((num) => (
              <AnimatedSection key={num} delay={num * 0.1}>
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-lg group">
                  <Image
                    src={`https://images.unsplash.com/photo-${1486406146926 + num}26-c627a92ad1ab?w=400&h=600&fit=crop`}
                    alt={`Home Page ${num}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <p className="text-white text-xl font-semibold">Home Page {num}</p>
                  </div>
                </div>
                <p className="text-center mt-4 text-sm text-gray-600">Home Page {num}</p>
              </AnimatedSection>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <AnimatedSection delay={0.2}>
              <h3 className="text-5xl font-bold text-accent mb-2">
                <Counter from={0} to={24} />
              </h3>
              <p className="text-gray-600">Layouts Handmade</p>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <h3 className="text-5xl font-bold text-accent mb-2">
                <Counter from={0} to={4} />
              </h3>
              <p className="text-gray-600">Home Pages</p>
            </AnimatedSection>
            <AnimatedSection delay={0.4}>
              <h3 className="text-5xl font-bold text-accent mb-2">
                <Counter from={0} to={12} />
              </h3>
              <p className="text-gray-600">Portfolio & Services Styles</p>
            </AnimatedSection>
            <AnimatedSection delay={0.5}>
              <h3 className="text-5xl font-bold text-accent mb-2">
                <Counter from={0} to={20} />+
              </h3>
              <p className="text-gray-600">Inner Pages</p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-16">
            <p className="text-accent text-sm font-semibold mb-4 uppercase tracking-wide">AMAZING TOOLSET</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Powerful Features & Elements
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <AnimatedSection key={feature.title} delay={index * 0.1}>
                <div className="group relative overflow-hidden rounded-lg shadow-lg">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <h3 className="text-white text-xl font-semibold p-6">{feature.title}</h3>
                  </div>
                </div>
                <h3 className="text-lg font-semibold mt-4 text-center">{feature.title}</h3>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">What Our Clients Say</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatedSection delay={0.2}>
              <Testimonial
                quote="Dustro transformed our vision into reality. Their attention to detail and professionalism exceeded our expectations."
                author="James Wilson"
                role="CEO"
                company="Tech Innovations Inc"
              />
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <Testimonial
                quote="Outstanding work quality and excellent project management. They completed our office building ahead of schedule."
                author="Maria Garcia"
                role="Operations Director"
                company="Global Ventures"
              />
            </AnimatedSection>
            <AnimatedSection delay={0.4}>
              <Testimonial
                quote="The team's expertise in sustainable construction helped us achieve LEED certification. Highly recommended!"
                author="David Chen"
                role="Sustainability Manager"
                company="Green Solutions"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      <PartnerLogos />

      <section className="section-padding bg-primary dotted-pattern">
        <div className="container-custom">
          <AnimatedSection className="text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Dustro</h2>
            <h3 className="text-2xl md:text-3xl mb-8">
              Purchase Dustro Template & Build<br />Your Awesome Website Now
            </h3>
            <Button href="/contact">Purchase Now</Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
