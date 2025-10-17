import Link from 'next/link'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-accent mb-4">DUSTRO</h3>
            <p className="text-gray-300 text-sm">
              Professional construction and architecture services for your dream projects.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-300 hover:text-accent transition-colors text-sm">About Us</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-accent transition-colors text-sm">Services</Link></li>
              <li><Link href="/projects" className="text-gray-300 hover:text-accent transition-colors text-sm">Projects</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-accent transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><Link href="/services" className="text-gray-300 hover:text-accent transition-colors text-sm">Architecture</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-accent transition-colors text-sm">Engineering</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-accent transition-colors text-sm">Construction</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-accent transition-colors text-sm">Real Estate</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>123 Construction St.</li>
              <li>Building City, BC 12345</li>
              <li>Phone: (123) 456-7890</li>
              <li>Email: info@dustro.com</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700">
        <div className="container-custom py-6">
          <p className="text-center text-gray-400 text-sm">
            © {currentYear} Dustro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
