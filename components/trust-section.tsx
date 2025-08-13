"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export default function TrustSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const trustPoints = [
    "✓ Verified by UPM Digital Trust Office",
    "✓ Secure Login System with 128-bit SSL Encryption",
    "✓ Official Paper Receipts Available for All Transactions",
    "✓ 24/7 Technical Support Hotline Available",
    "✓ Regular Security Audits Performed Monthly",
    "✓ Fully Compliant with MINET Data Protection Act 2000",
  ]

  return (
    <section className="py-12 px-4 bg-gradient-to-r from-secondary/40 to-secondary/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-8"
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-gradient-to-r from-green-600 to-green-800 text-white p-4 mb-4 retro-shadow max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold">🔒 SECURITY & TRUST GUARANTEE 🔒</h2>
          </div>
          <p className="text-foreground font-semibold">Your security and privacy are our highest priorities</p>
        </motion.div>

        <motion.div
          className="retro-card p-8 retro-shadow max-w-4xl mx-auto"
          initial={{ opacity: 0, x: -100 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="bg-green-100 border-2 border-green-400 p-3 mb-6 retro-inset">
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
              <span className="font-bold text-green-800">CERTIFIED SECURE BY UPM DIGITAL TRUST OFFICE</span>
              <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {trustPoints.map((point, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-3 p-3 bg-white border border-gray-300 retro-inset"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              >
                <div className="w-5 h-5 bg-gradient-to-br from-green-400 to-green-600 rounded-full mt-0.5 flex-shrink-0 border-2 border-green-700 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <span className="text-sm font-medium text-foreground">{point}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <div className="inline-block bg-gradient-to-b from-yellow-300 to-yellow-500 border-2 border-yellow-600 p-4 retro-shadow">
              <div className="font-bold text-yellow-900 text-sm">🏆 GOVERNMENT SECURITY CERTIFIED 🏆</div>
              <div className="text-xs text-yellow-800 mt-1">
                Certificate #: UPM-SEC-2001-001 | Valid Through: December 2001
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
