"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

interface ServiceCardProps {
  title: string
  description: string
  icon: string
  delay: number
}

function ServiceCard({ title, description, icon, delay }: ServiceCardProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <motion.div
      ref={ref}
      className="retro-service-card p-6 retro-shadow"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay }}
    >
      <div className="text-center">
        <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-accent to-primary border-2 border-gray-400 flex items-center justify-center retro-shadow">
          <span className="text-3xl filter drop-shadow-sm">{icon}</span>
        </div>

        <div className="bg-primary text-white p-2 mb-3 retro-shadow">
          <h3 className="font-bold text-lg">{title}</h3>
        </div>

        <p className="text-sm text-foreground mb-6 leading-relaxed font-medium">{description}</p>

        <motion.button
          className="retro-button px-8 py-3 text-sm font-bold text-primary border-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          ► Access Service
        </motion.button>
      </div>
    </motion.div>
  )
}

export default function ServicesSection() {
  const services = [
    {
      title: "Pay Bills & Taxes",
      description:
        "Securely pay your government bills, taxes, and fees online using our encrypted payment system. Print official receipts for your records.",
      icon: "💳",
    },
    {
      title: "Apply for Benefits",
      description:
        "Submit applications for social services, permits, and government benefits. Track your application status in real-time.",
      icon: "📋",
    },
    {
      title: "Track Your Requests",
      description:
        "Monitor the progress of your government service requests and receive updates via our secure messaging system.",
      icon: "📊",
    },
  ]

  return (
    <section className="py-12 px-4 bg-gradient-to-b from-secondary/30 to-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-primary text-white p-4 mb-4 retro-shadow max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold">🏛️ GOVERNMENT SERVICES ONLINE 🏛️</h2>
          </div>
          <p className="text-foreground font-semibold">
            Access essential services from the comfort of your home computer
          </p>
          <p className="text-accent text-sm mt-2 blink-text">★ Available 24 Hours a Day, 7 Days a Week ★</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} {...service} delay={index * 0.2} />
          ))}
        </div>
      </div>
    </section>
  )
}
