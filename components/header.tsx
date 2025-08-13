"use client"

import { motion } from "framer-motion"

export default function Header() {
  return (
    <motion.header
      className="retro-header-gradient text-white py-4 px-4 retro-shadow"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-2">
          <motion.div
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center retro-shadow"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">UPM</span>
            </div>
          </motion.div>
          <div>
            <h1 className="text-2xl font-bold tracking-wide">UPM eCenter</h1>
            <p className="text-sm opacity-90 font-semibold">Your Government, One Click Away — Safe. Simple. Secure.</p>
          </div>
        </div>

        <motion.nav
          className="border-t border-white/30 pt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-yellow-300 transition-colors font-semibold">
              Home
            </a>
            <a href="#" className="hover:text-yellow-300 transition-colors">
              Services
            </a>
            <a href="#" className="hover:text-yellow-300 transition-colors">
              About
            </a>
            <a href="#" className="hover:text-yellow-300 transition-colors">
              Contact
            </a>
            <a href="#" className="hover:text-yellow-300 transition-colors">
              Help
            </a>
          </div>
        </motion.nav>
      </div>
    </motion.header>
  )
}
