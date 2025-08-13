"use client"

import { motion } from "framer-motion"

export default function HeroSection() {
  return (
    <section className="py-8 px-4 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-primary mb-2">Welcome to the Digital Government Portal</h2>
          <p className="text-accent font-semibold blink-text">★ Now Online - Serving Citizens 24/7 ★</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="retro-card p-6 retro-shadow">
              <div className="bg-primary text-white p-2 mb-4 retro-shadow">
                <h3 className="text-lg font-bold text-center">📢 Presidential Welcome Message</h3>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-foreground">
                <p className="font-semibold">Fellow citizens of the United Pingdom of MINET,</p>
                <p>
                  Today marks a revolutionary step forward in government service delivery. The UPM eCenter represents
                  our unwavering commitment to bringing essential government services directly to your computer screen,
                  available 24 hours a day, 7 days a week.
                </p>
                <p>
                  Through this state-of-the-art secure digital platform, you can now access vital services, fulfill your
                  civic obligations, and track your requests with complete confidence in our advanced digital security
                  infrastructure.
                </p>
                <p className="font-bold text-accent">
                  Together, we are building a more connected, efficient, and modern MINET for the 21st century.
                </p>

                <div className="mt-6 pt-4 border-t-2 border-primary/30 bg-secondary/30 p-3 retro-inset">
                  <p className="font-bold text-primary">President Maria Gonzalez-Chen</p>
                  <p className="text-xs text-muted-foreground">United Pingdom of MINET</p>
                  <p className="text-xs text-muted-foreground italic">January 15, 2001</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="retro-card p-6 retro-shadow">
              <div className="bg-primary text-white p-2 mb-4 text-center">
                <h4 className="font-bold">Official Presidential Portrait</h4>
              </div>
              <div className="border-4 border-gray-600 p-2 bg-white">
                <img
                  src="/placeholder.svg?height=240&width=180"
                  alt="President Maria Gonzalez-Chen - Official Portrait"
                  className="w-44 h-60 object-cover"
                />
              </div>
              <div className="mt-3 text-center bg-secondary/50 p-2">
                <p className="text-xs font-semibold text-primary">President Maria Gonzalez-Chen</p>
                <p className="text-xs text-muted-foreground">Official Portrait - 2001</p>
                <p className="text-xs text-muted-foreground">© UPM Digital Archives</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
