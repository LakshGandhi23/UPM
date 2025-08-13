"use client"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"

export default function HomePage() {
  const [currentTime, setCurrentTime] = useState("")
  const [visitorCount, setVisitorCount] = useState(1247)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleString())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const newsItems = [
    "🚨 NEW: Online passport applications now available",
    "📋 Tax filing deadline extended to April 30th",
    "🏛️ Government offices closed on Memorial Day",
    "💻 System maintenance scheduled for Sunday 2-4 AM",
  ]

  const [currentNews, setCurrentNews] = useState(0)

  useEffect(() => {
    const newsTimer = setInterval(() => {
      setCurrentNews((prev) => (prev + 1) % newsItems.length)
    }, 4000)
    return () => clearInterval(newsTimer)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-blue-50 to-purple-50">
      {/* Patriotic Top Banner */}
      <div className="h-3 bg-gradient-to-r from-red-600 via-white via-blue-600 to-red-600"></div>

      {/* Status Bar */}
      <div className="bg-gray-200 border-b-2 border-gray-400 px-4 py-1 text-xs font-mono">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex items-center space-x-4">
            <span className="text-green-700">🟢 SYSTEM ONLINE</span>
            <span>Visitors: {visitorCount.toLocaleString()}</span>
            <span>Server Time: {currentTime}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="bg-green-500 text-white px-2 py-0.5 rounded text-xs">SECURE</span>
            <span>🔒 SSL</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <motion.header
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 text-white shadow-2xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <motion.div
                initial={{ rotate: -180, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ duration: 1, type: "spring" }}
                className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-xl border-4 border-white"
              >
                <span className="text-3xl">🏛️</span>
              </motion.div>
              <div>
                <motion.h1
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl font-bold tracking-wider text-yellow-300 retro-glow"
                >
                  UPM eCenter
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-blue-200 text-lg font-semibold"
                >
                  United Pingdom of MINET • Digital Government Portal
                </motion.p>
                <div className="text-yellow-400 text-sm font-bold mt-1">
                  "Connecting Citizens to Government Since 1999"
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg border-2 border-green-400">
                <div className="font-bold text-lg">🔐 SECURE ACCESS</div>
                <div className="text-xs text-green-200">256-bit SSL Encryption</div>
                <div className="text-xs text-green-200">Government Certified</div>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Navigation */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-900 shadow-lg">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex space-x-1">
            {["HOME", "SERVICES", "FORMS & DOCUMENTS", "CITIZEN CENTER", "HELP DESK", "CONTACT"].map((item, index) => (
              <motion.a
                key={item}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="px-6 py-4 text-white font-bold text-sm hover:bg-blue-700 hover:text-yellow-300 transition-all duration-200 border-r border-blue-700 last:border-r-0"
              >
                {item}
              </motion.a>
            ))}
          </nav>
        </div>
      </div>

      {/* Scrolling News Ticker */}
      <div className="bg-yellow-400 text-black py-2 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center">
            <span className="bg-red-600 text-white px-3 py-1 text-xs font-bold mr-4 blink-text">BREAKING NEWS</span>
            <motion.div
              key={currentNews}
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              className="font-bold text-sm"
            >
              {newsItems[currentNews]}
            </motion.div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Hero Welcome Section */}
        <motion.section
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="retro-card p-8 bg-gradient-to-br from-white to-blue-50"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-4xl font-bold text-blue-900 mb-6"
              >
                Welcome to the Digital Revolution
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-gradient-to-r from-yellow-100 to-yellow-200 border-l-8 border-yellow-500 p-6 mb-6 retro-shadow"
              >
                <div className="flex items-center mb-2">
                  <span className="text-2xl mr-3">📢</span>
                  <span className="font-bold text-yellow-800 text-lg">OFFICIAL ANNOUNCEMENT</span>
                </div>
                <p className="text-yellow-900 font-semibold">
                  Revolutionary 24/7 online government services now available! Access all citizen services from your
                  home computer with our cutting-edge digital infrastructure.
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="text-gray-700 text-lg leading-relaxed mb-8"
              >
                The United Pingdom of MINET proudly presents the most advanced electronic government portal of the new
                millennium. Experience the future of citizen services with our state-of-the-art digital platform,
                designed for the modern connected citizen.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
                className="flex space-x-4"
              >
                <button className="retro-button px-8 py-4 text-blue-900 font-bold text-lg retro-pulse">
                  🚀 START YOUR JOURNEY →
                </button>
                <button className="retro-button px-6 py-4 text-blue-900 font-bold">📖 CITIZEN GUIDE</button>
              </motion.div>
            </div>

            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="retro-card p-6 bg-gradient-to-br from-white to-gray-50"
              >
                <div className="bg-blue-900 text-white p-4 mb-4 retro-shadow">
                  <h3 className="font-bold text-lg mb-2">PRESIDENTIAL MESSAGE</h3>
                </div>
                <img
                  src="/placeholder.svg?height=250&width=200"
                  alt="President Johnson Official Portrait"
                  className="mx-auto mb-4 retro-shadow border-4 border-gold-400"
                />
                <div className="bg-blue-50 p-4 retro-inset">
                  <p className="text-blue-900 font-bold text-lg mb-2">Hon. President Johnson</p>
                  <p className="text-gray-700 italic">
                    "Together, we're building a digital bridge between government and citizens, making democracy more
                    accessible than ever before."
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Enhanced Services Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">🌟 PREMIER DIGITAL SERVICES 🌟</h2>
            <p className="text-gray-600 text-lg">Access all government services 24/7 from anywhere</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Electronic Tax Filing",
                icon: "💰",
                desc: "File your federal and state taxes securely online with our advanced e-filing system",
                status: "HOT!",
                color: "bg-green-600",
                features: ["Instant Processing", "Secure Upload", "24/7 Support"],
              },
              {
                title: "Digital License Center",
                icon: "🆔",
                desc: "Renew driver's licenses, permits, and professional certifications online",
                status: "POPULAR",
                color: "bg-blue-600",
                features: ["Quick Renewal", "Photo Upload", "Express Delivery"],
              },
              {
                title: "Citizen Document Hub",
                icon: "📋",
                desc: "Request birth certificates, marriage licenses, and official documents",
                status: "NEW!",
                color: "bg-purple-600",
                features: ["Instant Download", "Certified Copies", "Secure Storage"],
              },
              {
                title: "Business Registration",
                icon: "🏢",
                desc: "Register new businesses, file annual reports, and manage corporate documents",
                status: "FEATURED",
                color: "bg-orange-600",
                features: ["Fast Processing", "Legal Compliance", "Expert Support"],
              },
              {
                title: "Property Services",
                icon: "🏠",
                desc: "Access property records, pay taxes, and manage real estate documents",
                status: "UPDATED",
                color: "bg-teal-600",
                features: ["Property Search", "Tax Calculator", "Document Archive"],
              },
              {
                title: "Voting & Elections",
                icon: "🗳️",
                desc: "Register to vote, find polling locations, and access election information",
                status: "SECURE",
                color: "bg-red-600",
                features: ["Voter Registration", "Ballot Preview", "Election Results"],
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="retro-service-card p-6 cursor-pointer group"
              >
                <div className="text-center">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-200">
                    {service.icon}
                  </div>
                  <h3 className="font-bold text-blue-900 text-xl mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.desc}</p>

                  <div className="space-y-2 mb-4">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="text-sm text-gray-500 flex items-center justify-center">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div
                    className={`${service.color} text-white px-4 py-2 text-sm font-bold inline-block blink-text retro-shadow`}
                  >
                    {service.status}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Enhanced Security Section */}
        <motion.section
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
          className="retro-card p-8 bg-gradient-to-br from-green-50 to-blue-50"
        >
          <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center">
            🛡️ MAXIMUM SECURITY & TRUST CERTIFICATIONS 🛡️
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-green-700 text-xl mb-4 flex items-center">
                <span className="text-2xl mr-2">✅</span>
                SECURITY VERIFIED
              </h3>
              <ul className="space-y-3">
                {[
                  "256-bit Military-Grade SSL Encryption",
                  "Government Security Clearance Level 5",
                  "HIPAA Privacy Protection Compliant",
                  "24/7/365 Cybersecurity Monitoring",
                  "Multi-Factor Authentication Ready",
                  "Biometric Security Integration",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center text-sm">
                    <span className="w-3 h-3 bg-green-500 rounded-full mr-3 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-green-100 to-green-200 border-4 border-green-500 p-6 retro-shadow">
                <div className="text-4xl mb-3">🏆</div>
                <div className="font-bold text-green-800 text-lg mb-2">CERTIFIED SECURE</div>
                <div className="text-sm text-green-700 mb-3">Digital Trust Authority</div>
                <div className="bg-green-600 text-white px-3 py-1 text-xs font-bold">LEVEL AAA+ SECURITY</div>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-blue-700 text-xl mb-4 flex items-center">
                <span className="text-2xl mr-2">🏅</span>
                AWARDS & RECOGNITION
              </h3>
              <div className="space-y-4">
                {[
                  { award: "Digital Excellence Award 2001", org: "Tech Innovation Council" },
                  { award: "Best Government Portal 2000", org: "Civic Technology Awards" },
                  { award: "Security Excellence Certificate", org: "Cybersecurity Institute" },
                  { award: "Accessibility Champion 2001", org: "Digital Inclusion Alliance" },
                ].map((item, idx) => (
                  <div key={idx} className="bg-blue-50 p-3 retro-inset">
                    <div className="font-bold text-blue-800 text-sm">{item.award}</div>
                    <div className="text-xs text-blue-600">{item.org}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Enhanced Notice Board */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="retro-card p-8 bg-gradient-to-br from-yellow-50 to-orange-50"
        >
          <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center flex items-center justify-center">
            <span className="text-3xl mr-3">📋</span>
            OFFICIAL GOVERNMENT NOTICE BOARD
            <span className="text-3xl ml-3">📋</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 border-4 border-yellow-500 p-6 retro-shadow">
              <h3 className="font-bold text-yellow-800 text-lg mb-4 flex items-center">
                <span className="text-xl mr-2">🚨</span>
                URGENT NOTICES
              </h3>
              <div className="space-y-4">
                {[
                  { type: "MAINTENANCE", msg: "System maintenance scheduled: Sunday 2:00-4:00 AM EST", urgent: true },
                  { type: "DEADLINE", msg: "Tax filing deadline extended to April 30th, 2001", urgent: false },
                  {
                    type: "SECURITY",
                    msg: "New security protocols implemented for enhanced protection",
                    urgent: false,
                  },
                ].map((notice, idx) => (
                  <div key={idx} className="flex items-start space-x-3 bg-white p-3 retro-inset">
                    <span
                      className={`px-2 py-1 text-xs font-bold text-white ${notice.urgent ? "bg-red-600 blink-text" : "bg-blue-600"}`}
                    >
                      {notice.type}
                    </span>
                    <div className="text-sm text-gray-700">{notice.msg}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-100 to-blue-200 border-4 border-blue-500 p-6 retro-shadow">
              <h3 className="font-bold text-blue-800 text-lg mb-4 flex items-center">
                <span className="text-xl mr-2">📈</span>
                SYSTEM STATUS
              </h3>
              <div className="space-y-4">
                {[
                  { service: "Tax Filing System", status: "ONLINE", uptime: "99.9%" },
                  { service: "License Renewal", status: "ONLINE", uptime: "99.8%" },
                  { service: "Document Services", status: "ONLINE", uptime: "99.7%" },
                  { service: "Payment Gateway", status: "ONLINE", uptime: "100%" },
                ].map((system, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-white p-3 retro-inset">
                    <div className="text-sm font-semibold text-gray-700">{system.service}</div>
                    <div className="flex items-center space-x-2">
                      <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                      <span className="text-xs text-green-700 font-bold">{system.status}</span>
                      <span className="text-xs text-gray-500">({system.uptime})</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Enhanced Footer */}
      <footer className="bg-gradient-to-b from-gray-800 to-gray-900 text-white mt-16 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-yellow-300 text-lg mb-4">📞 CONTACT CENTER</h3>
              <div className="space-y-2 text-sm">
                <p className="flex items-center">
                  <span className="mr-2">☎️</span> 1-800-UPM-GOVT (876-4688)
                </p>
                <p className="flex items-center">
                  <span className="mr-2">📧</span> support@upm.gov
                </p>
                <p className="flex items-center">
                  <span className="mr-2">📍</span> 123 Government Plaza
                </p>
                <p className="ml-6">Capital City, UPM 12345-6789</p>
                <p className="flex items-center">
                  <span className="mr-2">📠</span> 1-800-UPM-FAX (876-4329)
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-yellow-300 text-lg mb-4">🕒 SERVICE HOURS</h3>
              <div className="space-y-2 text-sm">
                <p>
                  <strong>Phone Support:</strong>
                </p>
                <p>Monday - Friday: 7:00 AM - 8:00 PM</p>
                <p>Saturday: 9:00 AM - 5:00 PM</p>
                <p>Sunday: 12:00 PM - 6:00 PM</p>
                <p className="text-yellow-300 font-bold mt-3">🌐 Online Services: 24/7/365</p>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-yellow-300 text-lg mb-4">🔗 QUICK LINKS</h3>
              <div className="space-y-2 text-sm">
                <a href="#" className="block hover:text-yellow-300 transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="block hover:text-yellow-300 transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="block hover:text-yellow-300 transition-colors">
                  Accessibility Statement
                </a>
                <a href="#" className="block hover:text-yellow-300 transition-colors">
                  Site Map
                </a>
                <a href="#" className="block hover:text-yellow-300 transition-colors">
                  Freedom of Information Act
                </a>
                <a href="#" className="block hover:text-yellow-300 transition-colors">
                  Government Jobs
                </a>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-6 retro-card">
                <div className="text-yellow-300 font-bold text-lg mb-3">🏆 AWARD WINNING PORTAL</div>
                <div className="text-xs leading-relaxed">
                  "Outstanding Digital Government Initiative 2001"
                  <br />
                  <em>- International Digital Excellence Awards</em>
                </div>
                <div className="mt-4 pt-4 border-t border-blue-700">
                  <div className="text-yellow-400 font-bold text-sm">CERTIFIED SECURE</div>
                  <div className="text-xs">🔒 256-bit SSL Encryption</div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-600 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center text-xs">
              <p>© 2001 United Pingdom of MINET Government | All Rights Reserved</p>
              <div className="flex items-center space-x-4 mt-4 md:mt-0">
                <span className="text-yellow-300">🔒 This site is secured with 256-bit SSL encryption</span>
                <span className="bg-green-600 px-2 py-1 rounded text-white font-bold">VERIFIED SECURE</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
