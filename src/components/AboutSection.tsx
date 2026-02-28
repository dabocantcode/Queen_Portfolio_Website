import React from 'react'
import { motion } from 'framer-motion'
import {
    SparklesIcon,
    TargetIcon,
    TrendingUpIcon,
    UsersIcon,
    MapPinIcon,
    PhoneIcon,
    MailIcon,
    GlobeIcon,
} from 'lucide-react'

const strengths = [
    { icon: TargetIcon, label: 'Campaign Coordination', color: 'from-brown/20 to-accent/10' },
    { icon: SparklesIcon, label: 'Creative Design', color: 'from-accent/20 to-brown/10' },
    { icon: TrendingUpIcon, label: 'Marketing Research', color: 'from-brown/15 to-khaki/30' },
    { icon: UsersIcon, label: 'Event Organization', color: 'from-khaki/30 to-brown/15' },
]

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.3 },
    },
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
}

export function AboutSection() {
    return (
        <section id="about" className="py-24 md:py-32 bg-beige relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-brown/5 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-accent/5 to-transparent rounded-full blur-3xl" />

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
                        Get to know me
                    </motion.span>
                    <h2 className="font-heading text-3xl md:text-5xl font-bold text-text mb-4">
                        About Me
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-brown to-accent mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Profile Photo */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="flex justify-center"
                    >
                        <div className="relative group">
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                                className="relative z-10"
                            >
                                <img
                                    src="/profile.jpg"
                                    alt="Christine Queen Dayola"
                                    className="w-72 h-72 md:w-80 md:h-80 rounded-3xl object-cover shadow-warm-lg"
                                />
                                {/* Overlay gradient on hover */}
                                <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-brown/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </motion.div>
                            {/* Decorative elements */}
                            <div className="absolute -bottom-6 -right-6 w-28 h-28 bg-gradient-to-br from-brown/10 to-accent/10 rounded-3xl -z-0" />
                            <div className="absolute -top-6 -left-6 w-20 h-20 bg-gradient-to-br from-accent/20 to-brown/5 rounded-full -z-0" />
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                                className="absolute -top-3 -right-3 w-12 h-12 border-2 border-dashed border-brown/20 rounded-full -z-0"
                            />
                        </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <p className="text-warm-grey text-lg leading-relaxed mb-6">
                            Hi! I'm <strong className="text-text">Christine Queen Dayola</strong>, a
                            BS Business Administration – Marketing Management student at the
                            Polytechnic University of the Philippines, Quezon City Campus.
                            I am seeking a challenging and rewarding position where I can utilize
                            my skills and contribute to the company's success while continuing
                            to grow and develop in my career.
                        </p>

                        <div className="flex flex-col gap-3 mb-8">
                            {[
                                { icon: MapPinIcon, text: 'Batasan Hills, Quezon City, Metro Manila' },
                                { icon: PhoneIcon, text: '0967 337 0004' },
                                { icon: MailIcon, text: 'dchristinequeen@gmail.com', href: 'mailto:dchristinequeen@gmail.com' },
                                { icon: GlobeIcon, text: 'Languages: Filipino, English' },
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 + index * 0.1 }}
                                    className="flex items-center gap-3 text-warm-grey text-sm group"
                                >
                                    <div className="w-8 h-8 rounded-lg bg-brown/10 flex items-center justify-center group-hover:bg-brown/20 transition-colors">
                                        <item.icon className="w-4 h-4 text-brown" />
                                    </div>
                                    {item.href ? (
                                        <a href={item.href} className="hover:text-brown transition-colors">{item.text}</a>
                                    ) : (
                                        <span>{item.text}</span>
                                    )}
                                </motion.div>
                            ))}
                        </div>

                        {/* Strength Cards */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="grid grid-cols-2 gap-3"
                        >
                            {strengths.map((strength) => (
                                <motion.div
                                    key={strength.label}
                                    variants={itemVariants}
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    className={`bg-gradient-to-br ${strength.color} backdrop-blur-sm rounded-xl p-4 flex items-center gap-3 cursor-pointer border border-white/50 shadow-sm hover:shadow-warm transition-all`}
                                >
                                    <div className="w-10 h-10 rounded-lg bg-white/80 flex items-center justify-center">
                                        <strength.icon className="w-5 h-5 text-brown" />
                                    </div>
                                    <span className="text-sm font-medium text-text">
                                        {strength.label}
                                    </span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
