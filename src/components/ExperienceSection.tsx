import React from 'react'
import { motion } from 'framer-motion'
import { BriefcaseIcon, CalendarIcon } from 'lucide-react'

const experienceData = [
    {
        position: 'Promotion Head',
        organization: '27th Founding Anniversary – PUP Quezon City',
        period: 'Jul – Oct 2025',
        responsibilities: [
            'Tracking student tickets for the founding anniversary event',
            'Advertising and promoting events across campus channels',
        ],
    },
    {
        position: 'Assistant Sponsor Head – Mom3ntum',
        organization: 'SEOdyssey: Sailing Beyond Search Horizons Seminar',
        period: 'Oct 2024 – Jan 2025',
        responsibilities: [
            'Contacting potential sponsors for the marketing seminar',
            'Sending sponsorship emails and coordinating with partner companies',
        ],
    },
    {
        position: 'Tutor',
        organization: 'DSWD Tara Basa Tutoring Program',
        period: 'Jul 1 – Jul 26, 2024',
        responsibilities: [
            'Teaching and assisting children in learning activities',
            'Supporting literacy development through structured tutoring sessions',
        ],
    },
]

export function ExperienceSection() {
    return (
        <section id="experience" className="py-24 md:py-32 bg-beige relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute top-20 right-20 w-64 h-64 bg-brown/5 rounded-full blur-3xl" />
                <div className="absolute bottom-20 left-20 w-48 h-48 bg-accent/5 rounded-full blur-3xl" />
            </div>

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
                        Work & Volunteer
                    </motion.span>
                    <h2 className="font-heading text-3xl md:text-5xl font-bold text-text mb-4">
                        Experience
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-brown to-accent mx-auto rounded-full" />
                </motion.div>

                <div className="relative">
                    {/* Timeline line with gradient */}
                    <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brown via-accent/50 to-brown/20" />

                    <div className="space-y-8">
                        {experienceData.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                                className="relative pl-12 md:pl-20"
                            >
                                {/* Timeline marker */}
                                <motion.div
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15 + 0.3, type: 'spring', stiffness: 300 }}
                                    className="absolute left-2 md:left-6 top-6 w-5 h-5 bg-gradient-to-br from-brown to-accent rounded-full border-4 border-beige z-10"
                                />

                                {/* Card */}
                                <motion.div
                                    whileHover={{ y: -4, x: 4 }}
                                    transition={{ duration: 0.3 }}
                                    className="bg-white rounded-2xl p-6 shadow-warm hover:shadow-warm-lg transition-all border-l-4 border-gradient-to-b border-brown relative overflow-hidden group"
                                >
                                    {/* Hover accent */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-brown/0 to-brown/[0.02] group-hover:to-brown/[0.05] transition-all duration-500" />

                                    <div className="relative z-10">
                                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                                            <div className="flex items-start gap-4">
                                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brown/10 to-accent/10 flex items-center justify-center flex-shrink-0 group-hover:from-brown group-hover:to-accent transition-all duration-500">
                                                    <BriefcaseIcon className="w-6 h-6 text-brown group-hover:text-white transition-colors duration-500" />
                                                </div>
                                                <div>
                                                    <h3 className="font-heading text-xl font-semibold text-text">
                                                        {item.position}
                                                    </h3>
                                                    <p className="text-warm-grey font-medium">
                                                        {item.organization}
                                                    </p>
                                                </div>
                                            </div>
                                            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brown bg-beige px-3 py-1.5 rounded-full self-start">
                                                <CalendarIcon className="w-3.5 h-3.5" />
                                                {item.period}
                                            </span>
                                        </div>

                                        <ul className="space-y-2 ml-16">
                                            {item.responsibilities.map((resp, respIndex) => (
                                                <motion.li
                                                    key={respIndex}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: index * 0.15 + respIndex * 0.1 + 0.3 }}
                                                    className="text-warm-grey text-sm flex items-start gap-2"
                                                >
                                                    <span className="w-1.5 h-1.5 bg-gradient-to-br from-brown to-accent rounded-full mt-2 flex-shrink-0" />
                                                    {resp}
                                                </motion.li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
