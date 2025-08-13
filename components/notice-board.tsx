"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

interface NoticeItemProps {
  date: string
  headline: string
  link: string
  index: number
  isNew?: boolean
}

function NoticeItem({ date, headline, link, index, isNew }: NoticeItemProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <motion.div
      ref={ref}
      className="border-b-2 border-gray-300 py-3 hover:bg-secondary/30 transition-colors"
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="flex gap-4 items-start">
        <div className="bg-gray-800 text-green-400 px-3 py-1 font-mono text-xs border border-gray-600 retro-inset">
          {date}
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2">
            {isNew && <span className="bg-red-600 text-white px-2 py-1 text-xs font-bold blink-text">NEW!</span>}
            <h4 className="text-sm font-bold text-primary hover:text-accent cursor-pointer transition-colors">
              {headline}
            </h4>
          </div>
        </div>

        <motion.span
          className="text-xs text-accent hover:text-primary cursor-pointer font-semibold border border-accent px-2 py-1 retro-button"
          whileHover={{ scale: 1.05 }}
        >
          Read More →
        </motion.span>
      </div>
    </motion.div>
  )
}

export default function NoticeBoard() {
  const notices = [
    {
      date: "2001-03-15",
      headline: "New Online Tax Filing System Now Available - File Your 2000 Returns",
      link: "/news/tax-filing-2001",
      isNew: true,
    },
    {
      date: "2001-03-10",
      headline: "Scheduled System Maintenance - March 18th, 2001 (2:00 AM - 4:00 AM)",
      link: "/news/maintenance-march",
      isNew: true,
    },
    {
      date: "2001-03-05",
      headline: "Digital ID Cards Now Available for Enhanced Online Services",
      link: "/news/digital-id-cards",
    },
    {
      date: "2001-02-28",
      headline: "UPM eCenter Wins 2001 Government Innovation Excellence Award",
      link: "/news/innovation-award",
    },
    {
      date: "2001-02-20",
      headline: "Enhanced Security Features Added to Citizen Login System",
      link: "/news/security-update",
    },
  ]

  return (
    <section className="py-12 px-4 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-primary text-white p-4 mb-6 retro-shadow">
                <h2 className="text-2xl font-bold text-center">📰 LATEST GOVERNMENT UPDATES 📰</h2>
              </div>

              <div className="retro-card retro-shadow">
                <div className="bg-gradient-to-r from-red-600 to-red-800 text-white px-4 py-3 border-b-2 border-red-900">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm">🚨 OFFICIAL GOVERNMENT NOTICES 🚨</h3>
                    <div className="text-xs bg-red-900 px-2 py-1 rounded">UPDATED DAILY</div>
                  </div>
                </div>

                <div className="p-6">
                  {notices.map((notice, index) => (
                    <NoticeItem key={index} {...notice} index={index} />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <div className="space-y-6">
            <motion.div
              className="retro-card p-6 retro-shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="bg-accent text-white p-3 mb-4 retro-shadow">
                <h3 className="font-bold text-center">⚡ QUICK ACCESS LINKS ⚡</h3>
              </div>

              <div className="space-y-3 text-sm">
                {[
                  "🔐 Citizen Login Portal",
                  "🏢 Business Services Center",
                  "❓ Help & Support Desk",
                  "📞 Contact Government Office",
                  "🔒 Privacy & Security Policy",
                ].map((link, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    className="block text-primary hover:text-accent font-semibold p-2 border border-gray-300 retro-button transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    → {link}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="retro-card p-6 retro-shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="bg-green-600 text-white p-3 mb-4 retro-shadow">
                <h3 className="font-bold text-center">📊 SYSTEM STATUS 📊</h3>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between p-2 bg-green-100 border border-green-300">
                  <span>Online Services:</span>
                  <span className="text-green-700 font-bold">OPERATIONAL</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-green-100 border border-green-300">
                  <span>Payment System:</span>
                  <span className="text-green-700 font-bold">SECURE</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-green-100 border border-green-300">
                  <span>Database:</span>
                  <span className="text-green-700 font-bold">ONLINE</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
