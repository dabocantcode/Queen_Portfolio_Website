import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCapIcon } from 'lucide-react'

const educationData = [
    {
        institution: 'Polytechnic University of the Philippines – Quezon City Campus',
        degree: 'Bachelor of Science in Business Administration – Major in Marketing Management',
        year: '2022 – Present',
        description:
            'Currently pursuing a degree in Marketing Management with focus on brand strategy, consumer behavior, and digital marketing.',
        highlight: true,
    },
    {
        institution: 'Our Lady of Fatima University',
        degree: 'Senior High School',
        year: '2020 – 2022',
        description:
            'Completed Senior High School education with academic distinction.',
    },
    {
        institution: 'Batasan Hills National High School',
        degree: 'Junior High School',
        year: '2016 – 2020',
        description:
            'Completed Junior High School education in Quezon City.',
    },
    {
        institution: 'San Diego Elementary School',
        degree: 'Elementary',
        year: '2011 – 2016',
        description:
            'Completed elementary education.',
    },
]

export function EducationSection() {
    return (
        <section id="education" className="py-24 md:py-32 bg-warm-white relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-[0.02]" style={{
                backgroundImage: 'radial-gradient(circle, #8B7355 1px, transparent 1px)',
                backgroundSize: '40px 40px',
            }} />

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-1.5 bg-brown/10 text-brown text-sm font-medium rounded-full mb-4"
                    >
                        Academic Journey
                    </motion.span>
                    <h2 className="font-heading text-3xl md:text-5xl font-bold text-text mb-4">
                        Education
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-brown to-accent mx-auto rounded-full" />
                </motion.div>

                <div className="relative">
                    {/* Timeline line with gradient */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brown via-accent/50 to-brown/20 md:-translate-x-0.5" />

                    <div className="space-y-12">
                        {educationData.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                                className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                            >
                                {/* Timeline marker */}
                                <motion.div
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15 + 0.3, type: 'spring', stiffness: 300 }}
                                    className={`absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-4 border-warm-white md:-translate-x-1/2 z-10 ${item.highlight ? 'bg-gradient-to-br from-brown to-accent' : 'bg-brown'}`}
                                />

                                {/* Pulse ring for current */}
                                {item.highlight && (
                                    <motion.div
                                        animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-brown/30 md:-translate-x-1/2 z-[9]"
                                    />
                                )}

                                {/* Card */}
                                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                                    <motion.div
                                        whileHover={{ y: -4 }}
                                        transition={{ duration: 0.3 }}
                                        className={`bg-white rounded-2xl p-6 shadow-warm hover:shadow-warm-lg transition-all border ${item.highlight ? 'border-brown/20' : 'border-transparent'}`}
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${item.highlight ? 'bg-gradient-to-br from-brown to-accent' : 'bg-beige'}`}>
                                                <GraduationCapIcon className={`w-6 h-6 ${item.highlight ? 'text-white' : 'text-brown'}`} />
                                            </div>
                                            <div>
                                                <span className="text-sm font-medium text-brown">
                                                    {item.year}
                                                </span>
                                                <h3 className="font-heading text-xl font-semibold text-text mt-1">
                                                    {item.degree}
                                                </h3>
                                                <p className="text-warm-grey font-medium mt-1">
                                                    {item.institution}
                                                </p>
                                                <p className="text-warm-grey-light text-sm mt-2">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
