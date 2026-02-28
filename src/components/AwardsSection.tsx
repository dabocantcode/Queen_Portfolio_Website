import React from 'react'
import { motion } from 'framer-motion'
import {
    TrophyIcon,
    MedalIcon,
    BadgeCheckIcon,
    StarIcon,
    CrownIcon,
    HeartPulseIcon,
    UsersIcon,
    SparklesIcon,
    BookOpenIcon,
    ShieldCheckIcon,
    LightbulbIcon,
} from 'lucide-react'

const awards = [
    {
        icon: CrownIcon,
        title: 'Quezon City Scholar',
        issuer: 'Quezon City Youth Development Office',
        year: '2024–Present',
        description: 'Scholarship recipient recognized by the QC Youth Development Office for academic excellence.',
    },
    {
        icon: TrophyIcon,
        title: "President's Lister",
        issuer: 'PUP Quezon City',
        year: '2023',
        description: "Achieved President's List standing for outstanding academic performance.",
    },
    {
        icon: MedalIcon,
        title: 'Academic Excellence Award – With Honors',
        issuer: 'Senior High School',
        year: '2022',
        description: 'Graduated with honors for consistent academic achievement.',
    },
    {
        icon: StarIcon,
        title: "Multiple Dean's List Awards",
        issuer: 'PUP Quezon City',
        year: 'Various',
        description: "Received Dean's List recognition in various subjects throughout college.",
    },
]

const certifications = [
    {
        icon: HeartPulseIcon,
        title: 'Basic Life Support and First Aid Training',
        issuer: 'Certified Training Provider',
        year: '2025',
    },
    {
        icon: UsersIcon,
        title: 'Governance Meeting Participation',
        issuer: 'University Governance',
        year: '2025',
    },
    {
        icon: SparklesIcon,
        title: 'Event Facilitator – Balangaw 2025',
        issuer: 'PUP Quezon City',
        year: '2025',
    },
    {
        icon: BookOpenIcon,
        title: 'Research Recognition – PWD Experiences',
        issuer: 'PUP Quezon City',
        year: '2025',
    },
    {
        icon: ShieldCheckIcon,
        title: 'LTS 2025 Leadership Training',
        issuer: 'Leadership Training Program',
        year: '2025',
    },
    {
        icon: BadgeCheckIcon,
        title: 'Super Marketista Marketing Seminar',
        issuer: 'PUP Marketing Department',
        year: '2023',
    },
    {
        icon: LightbulbIcon,
        title: 'Filipinovation Marketing Seminar',
        issuer: 'PUP Marketing Department',
        year: '2022',
    },
]

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
}

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export function AwardsSection() {
    return (
        <section id="awards" className="py-24 md:py-32 bg-warm-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-[0.02]" style={{
                backgroundImage: 'radial-gradient(circle, #A0845C 1px, transparent 1px)',
                backgroundSize: '35px 35px',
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
                        Recognition
                    </motion.span>
                    <h2 className="font-heading text-3xl md:text-5xl font-bold text-text mb-4">
                        Awards & Certifications
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-brown to-accent mx-auto rounded-full" />
                </motion.div>

                {/* Awards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid sm:grid-cols-2 gap-6 mb-20"
                >
                    {awards.map((award, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ y: -6 }}
                            className="bg-white rounded-2xl p-6 shadow-warm hover:shadow-warm-lg transition-all relative overflow-hidden group"
                        >
                            {/* Decorative ribbon */}
                            <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden">
                                <div className="absolute top-3 right-[-40px] w-[130px] bg-gradient-to-r from-accent/10 to-brown/10 text-center py-1.5 transform rotate-45">
                                    <span className="text-xs font-semibold text-brown">
                                        {award.year}
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <motion.div
                                    whileHover={{ rotate: [0, -10, 10, 0] }}
                                    transition={{ duration: 0.5 }}
                                    className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brown to-accent flex items-center justify-center flex-shrink-0 shadow-sm"
                                >
                                    <award.icon className="w-7 h-7 text-white" />
                                </motion.div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-heading text-lg font-semibold text-text mb-1 pr-10 group-hover:text-brown transition-colors">
                                        {award.title}
                                    </h3>
                                    <p className="text-brown text-sm font-medium mb-2">
                                        {award.issuer}
                                    </p>
                                    <p className="text-warm-grey text-sm leading-relaxed">
                                        {award.description}
                                    </p>
                                </div>
                            </div>

                            {/* Bottom gradient accent */}
                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brown/20 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                        </motion.div>
                    ))}
                </motion.div>

                {/* Certifications Sub-section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-10"
                >
                    <h3 className="font-heading text-2xl md:text-3xl font-bold text-text mb-4">
                        Certifications & Seminars
                    </h3>
                    <div className="w-12 h-0.5 bg-gradient-to-r from-brown to-accent mx-auto rounded-full" />
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ scale: 1.03, y: -3 }}
                            className="bg-white rounded-xl p-5 shadow-warm hover:shadow-warm-lg transition-all flex items-start gap-4 group relative overflow-hidden"
                        >
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brown/10 to-accent/10 flex items-center justify-center flex-shrink-0 group-hover:from-brown group-hover:to-accent transition-all duration-500">
                                <cert.icon className="w-5 h-5 text-brown group-hover:text-white transition-colors duration-500" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-semibold text-text group-hover:text-brown transition-colors">
                                    {cert.title}
                                </h4>
                                <p className="text-xs text-warm-grey mt-1">{cert.issuer}</p>
                                <span className="inline-block text-xs text-brown font-medium mt-1.5 bg-brown/5 px-2 py-0.5 rounded-full">
                                    {cert.year}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
