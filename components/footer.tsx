"use client"

import { motion } from "framer-motion"

export default function Footer() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <motion.footer
      className="bg-gradient-to-b from-gray-300 to-gray-400 border-t-4 border-gray-600 py-8 px-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="bg-primary text-white p-4 mb-6 retro-shadow text-center">
          <h3 className="text-xl font-bold">🏛️ UNITED PINGDOM OF MINET GOVERNMENT 🏛️</h3>
          <p className="text-sm mt-1">Official Digital Services Portal</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 text-sm">
          <div className="retro-card p-4">
            <h4 className="font-bold text-primary mb-3 border-b-2 border-primary pb-1">📍 CONTACT INFORMATION</h4>
            <div className="space-y-2 text-foreground">
              <p className="font-semibold">UPM Digital Services Division</p>
              <p>1200 Government Plaza, Suite 500</p>
              <p>New Pingdom, MINET 12345-6789</p>
              <p className="font-semibold mt-3">📞 Phone: (555) 123-GOVT</p>
              <p>📠 Fax: (555) 123-4567</p>
              <p>📧 Email: support@upm.gov.mn</p>
            </div>
          </div>

          <div className="retro-card p-4">
            <h4 className="font-bold text-primary mb-3 border-b-2 border-primary pb-1">🕐 SERVICE HOURS</h4>
            <div className="space-y-2 text-foreground">
              <div className="bg-green-100 p-2 border border-green-300">
                <p className="font-bold text-green-800">Online Services: 24/7</p>
              </div>
              <p>Phone Support: Mon-Fri 8AM-6PM</p>
              <p>Walk-in Services: Mon-Fri 9AM-5PM</p>
              <p className="font-semibold text-red-700">Emergency Services: 24/7</p>
              <p className="text-xs mt-2 text-muted-foreground">*Closed on Federal Holidays</p>
            </div>
          </div>

          <div className="retro-card p-4">
            <h4 className="font-bold text-primary mb-3 border-b-2 border-primary pb-1">🔒 SECURITY STATUS</h4>
            <div className="bg-green-100 border-2 border-green-400 p-4 retro-inset">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-bold text-green-800">SYSTEM STATUS: SECURE</span>
              </div>
              <div className="text-xs text-green-700 space-y-1">
                <p>🛡️ SSL Certificate: Valid</p>
                <p>🔐 Encryption: 128-bit Active</p>
                <p>✅ Last Security Scan: {currentDate}</p>
                <p>🏆 Security Rating: A+</p>
              </div>
            </div>
          </div>

          <div className="retro-card p-4">
            <h4 className="font-bold text-primary mb-3 border-b-2 border-primary pb-1">📋 QUICK SERVICES</h4>
            <div className="space-y-2 text-sm">
              {[
                "Tax Payment Portal",
                "License Renewals",
                "Permit Applications",
                "Benefit Claims",
                "Document Requests",
              ].map((service, index) => (
                <a
                  key={index}
                  href="#"
                  className="block text-accent hover:text-primary font-medium hover:underline transition-colors"
                >
                  → {service}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t-2 border-gray-600 mt-8 pt-6">
          <div className="bg-primary text-white p-4 retro-shadow text-center">
            <p className="font-bold">© 2001 United Pingdom of MINET Government. All Rights Reserved.</p>
            <p className="text-sm mt-2">
              This official government website is operated by the UPM Digital Trust Office under the authority of the
              Electronic Government Services Act of 2000 (Public Law 2000-156).
            </p>
            <div className="flex justify-center gap-4 mt-3 text-xs">
              <a href="#" className="hover:text-yellow-300 transition-colors">
                Privacy Policy
              </a>
              <span>|</span>
              <a href="#" className="hover:text-yellow-300 transition-colors">
                Terms of Service
              </a>
              <span>|</span>
              <a href="#" className="hover:text-yellow-300 transition-colors">
                Accessibility
              </a>
              <span>|</span>
              <a href="#" className="hover:text-yellow-300 transition-colors">
                Site Map
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
