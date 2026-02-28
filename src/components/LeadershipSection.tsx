import React from 'react'
import { motion } from 'framer-motion'
import {
    UsersIcon,
    ShieldIcon,
    MegaphoneIcon,
    HeartIcon,
} from 'lucide-react'

const leadershipRoles = [
    {
        icon: MegaphoneIcon,
        title: 'Public Information Officer',
        organization: 'Council of Leaders (A.Y. 2024–2025)',
        description:
            'Managed public communications and information dissemination for the Council of Leaders.',
        color: 'from-brown to-accent',
    },
    {
        icon: UsersIcon,
        title: 'Assistant Sponsor Head – Mom3ntum',
        organization: 'SEOdyssey Seminar',
        description:
            'Coordinated sponsorship efforts, contacted potential sponsors, and managed sponsorship communications.',
        color: 'from-accent to-brown',
    },
    {
        icon: ShieldIcon,
        title: 'Scholarship Coordination',
        organization: 'Kapataran ng Talino at Galing (KATAGA)',
        description:
            'Assisted in scholarship coordination and student support under KATAGA organization.',
        color: 'from-brown-dark to-brown',
    },
    {
        icon: HeartIcon,
        title: 'Member – Red Cross Youth Council',
        organization: 'PUP Quezon City',
        description:
            'Active member of Red Cross Youth Council, participating in humanitarian activities and community service.',
        color: 'from-accent to-brown-dark',
    },
]

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.15 },
    },
}

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export function LeadershipSection() {
    return (
        <section id="leadership" className="py-24 md:py-32 bg-warm-white relative overflow-hidden">
            {/* Background decoration */}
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
                        Roles & Responsibilities
                    </motion.span>
                    <h2 className="font-heading text-3xl md:text-5xl font-bold text-text mb-4">
                        Leadership
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-brown to-accent mx-auto rounded-full" />
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6"
                >
                    {leadershipRoles.map((role, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ scale: 1.03, y: -6 }}
                            className="bg-white rounded-2xl p-6 shadow-warm cursor-pointer group transition-all hover:shadow-warm-lg relative overflow-hidden"
                        >
                            {/* Top gradient accent */}
                            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${role.color} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />

                            <div className="relative z-10">
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center mb-4 shadow-sm`}>
                                    <role.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="font-heading text-lg font-semibold text-text mb-1 group-hover:text-brown transition-colors">
                                    {role.title}
                                </h3>
                                <p className="text-brown text-sm font-medium mb-3">
                                    {role.organization}
                                </p>
                                <p className="text-warm-grey text-sm leading-relaxed">
                                    {role.description}
                                </p>
                            </div>

                            {/* Background glow on hover */}
                            <div className={`absolute -bottom-12 -right-12 w-32 h-32 bg-gradient-to-br ${role.color} rounded-full opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500`} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
