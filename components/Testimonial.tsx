interface TestimonialProps {
  quote: string
  author: string
  role: string
  company?: string
}

const Testimonial = ({ quote, author, role, company }: TestimonialProps) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      <div className="text-accent text-5xl mb-4">"</div>
      <p className="text-gray-700 text-lg mb-6 italic leading-relaxed">{quote}</p>
      <div className="border-t pt-4">
        <p className="font-bold text-primary">{author}</p>
        <p className="text-gray-600 text-sm">
          {role} {company && `at ${company}`}
        </p>
      </div>
    </div>
  )
}

export default Testimonial
