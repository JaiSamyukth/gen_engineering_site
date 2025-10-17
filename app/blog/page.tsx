'use client'

import Image from 'next/image'
import Link from 'next/link'
import AnimatedSection from '@/components/AnimatedSection'

const blogPosts = [
  {
    id: 1,
    title: '10 Modern Architecture Trends in 2024',
    excerpt: 'Explore the latest trends shaping the future of architecture and construction design.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop',
    category: 'Architecture',
    date: 'Jan 15, 2024',
    author: 'Sarah Mitchell',
  },
  {
    id: 2,
    title: 'Sustainable Building Practices for the Future',
    excerpt: 'How green construction methods are transforming the industry and protecting our environment.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
    category: 'Sustainability',
    date: 'Jan 10, 2024',
    author: 'Michael Chen',
  },
  {
    id: 3,
    title: 'The Art of Project Management in Construction',
    excerpt: 'Essential strategies for managing complex construction projects efficiently.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=600&fit=crop',
    category: 'Management',
    date: 'Jan 5, 2024',
    author: 'Emily Rodriguez',
  },
  {
    id: 4,
    title: 'Smart Buildings: Technology Meets Construction',
    excerpt: 'Discover how IoT and automation are revolutionizing building management.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    category: 'Technology',
    date: 'Dec 28, 2023',
    author: 'John Anderson',
  },
  {
    id: 5,
    title: 'Urban Development: Creating Livable Cities',
    excerpt: 'Exploring urban planning strategies that enhance quality of life.',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop',
    category: 'Urban Planning',
    date: 'Dec 20, 2023',
    author: 'Sarah Mitchell',
  },
  {
    id: 6,
    title: 'Cost-Effective Construction Techniques',
    excerpt: 'Learn how to maximize value without compromising on quality.',
    image: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800&h=600&fit=crop',
    category: 'Construction',
    date: 'Dec 15, 2023',
    author: 'Michael Chen',
  },
]

export default function BlogPage() {
  return (
    <>
      <section className="relative bg-primary dotted-pattern py-32 pt-40">
        <div className="container-custom">
          <AnimatedSection className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Blog</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Insights, news, and updates from the world of construction and architecture
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <AnimatedSection key={post.id} delay={index * 0.1}>
                <article className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                  <Link href={`/blog/${post.id}`}>
                    <div className="relative aspect-video">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </Link>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm rounded-full">
                        {post.category}
                      </span>
                      <span className="text-sm text-gray-500">{post.date}</span>
                    </div>
                    <Link href={`/blog/${post.id}`}>
                      <h2 className="text-2xl font-bold mb-3 hover:text-accent transition-colors">
                        {post.title}
                      </h2>
                    </Link>
                    <p className="text-gray-600 mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">By {post.author}</span>
                      <Link href={`/blog/${post.id}`} className="text-accent font-semibold hover:underline">
                        Read More →
                      </Link>
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
