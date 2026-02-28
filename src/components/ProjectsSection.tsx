import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLinkIcon, SparklesIcon } from 'lucide-react'

const projects = [
    {
        title: '27th Founding Anniversary – PUP QC',
        category: 'Event Promotion',
        description:
            'Served as Promotion Head, managing student ticket tracking and advertising/promoting the founding anniversary events.',
        tags: ['Event Management', 'Promotion', 'Leadership'],
        accent: 'from-brown to-accent',
    },
    {
        title: 'SEOdyssey: Sailing Beyond Search Horizons',
        category: 'Marketing Seminar',
        description:
            'Assisted as Sponsor Head for the Mom3ntum team, coordinating sponsor outreach and managing sponsorship communications.',
        tags: ['Sponsorship', 'Coordination', 'Marketing'],
        accent: 'from-accent to-brown',
    },
    {
        title: 'DSWD Tara Basa Tutoring Program',
        category: 'Community Outreach',
        description:
            'Volunteered as a tutor, teaching and assisting children with learning activities as part of the DSWD literacy program.',
        tags: ['Tutoring', 'Volunteering', 'Education'],
        accent: 'from-brown-dark to-brown',
    },
    {
        title: 'PWD Experiences Research',
        category: 'Academic Research',
        description:
            'Conducted research on PWD Experiences in Selected Malls in Quezon City, contributing to inclusive marketing insights.',
        tags: ['Research', 'Accessibility', 'Analysis'],
        accent: 'from-accent to-brown-dark',
    },
    {
        title: 'Balangaw 2025 Event',
        category: 'Event Facilitation',
        description:
            'Served as event facilitator for the university Balangaw 2025 event, coordinating activities and participants.',
        tags: ['Facilitation', 'Events', 'Organization'],
        accent: 'from-brown to-brown-dark',
    },
    {
        title: 'Council of Leaders – PIO',
        category: 'Student Leadership',
        description:
            'Managed public information and communications for the Council of Leaders during academic year 2024–2025.',
        tags: ['Communications', 'PIO', 'Leadership'],
        accent: 'from-brown-dark to-accent',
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
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export function ProjectsSection() {
    return (
        <section id="projects" className="py-24 md:py-32 bg-beige relative overflow-hidden">
            {/* Background */}
            <div className="absolute top-20 right-20 w-64 h-64 bg-brown/5 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-20 w-48 h-48 bg-accent/5 rounded-full blur-3xl" />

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
                        My Work
                    </motion.span>
                    <h2 className="font-heading text-3xl md:text-5xl font-bold text-text mb-4">
                        Projects & Activities
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-brown to-accent mx-auto rounded-full" />
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ y: -8 }}
                            className="group bg-white rounded-2xl overflow-hidden shadow-warm hover:shadow-warm-lg transition-all"
                        >
                            {/* Gradient header */}
                            <div className={`relative h-40 bg-gradient-to-br ${project.accent} overflow-hidden`}>
                                {/* Decorative shapes */}
                                <div className="absolute inset-0 opacity-20">
                                    <div className="absolute top-4 right-4 w-16 h-16 border-2 border-white/30 rounded-full" />
                                    <div className="absolute bottom-4 left-4 w-8 h-8 border-2 border-white/20 rounded-lg rotate-45" />
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                        <SparklesIcon className="w-12 h-12 text-white/20" />
                                    </div>
                                </div>

                                {/* Category badge */}
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1.5 bg-white/90 backdrop-blur-sm text-brown text-xs font-semibold rounded-full shadow-sm">
                                        {project.category}
                                    </span>
                                </div>

                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500 flex items-center justify-center">
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileHover={{ opacity: 1, scale: 1 }}
                                        className="opacity-0 group-hover:opacity-100 transition-all duration-300"
                                    >
                                        <div className="px-5 py-2.5 bg-white/90 backdrop-blur-sm text-brown font-medium rounded-xl flex items-center gap-2 shadow-sm">
                                            View Details
                                            <ExternalLinkIcon className="w-4 h-4" />
                                        </div>
                                    </motion.div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="font-heading text-lg font-semibold text-text mb-2 group-hover:text-brown transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-warm-grey text-sm leading-relaxed mb-4">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2.5 py-1 bg-beige text-brown text-xs font-medium rounded-lg"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
