import React from 'react'
import { motion, useInView } from 'framer-motion'
import { CodeIcon, HeartHandshakeIcon } from 'lucide-react'
import { useRef } from 'react'

const hardSkills = [
    { name: 'Canva', level: 90 },
    { name: 'CapCut', level: 85 },
    { name: 'Microsoft Office', level: 88 },
    { name: 'Google Workspace', level: 85 },
    { name: 'Marketing Research', level: 80 },
    { name: 'Campaign Coordination', level: 82 },
]

const softSkills = [
    { name: 'Leadership', level: 90 },
    { name: 'Communication', level: 92 },
    { name: 'Event Organization', level: 88 },
    { name: 'Time Management', level: 85 },
    { name: 'Flexibility', level: 88 },
]

interface SkillBarProps {
    name: string
    level: number
    delay: number
    color?: string
}

function SkillBar({ name, level, delay, color = 'from-brown to-accent' }: SkillBarProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    return (
        <div ref={ref} className="mb-5 group">
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-text group-hover:text-brown transition-colors">{name}</span>
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: delay + 0.5 }}
                    className="text-xs font-semibold text-brown bg-brown/10 px-2 py-0.5 rounded-full"
                >
                    {level}%
                </motion.span>
            </div>
            <div className="h-2.5 bg-khaki/50 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${level}%` } : {}}
                    transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full bg-gradient-to-r ${color} rounded-full relative`}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0" />
                </motion.div>
            </div>
        </div>
    )
}

export function SkillsSection() {
    return (
        <section id="skills" className="py-24 md:py-32 bg-beige relative overflow-hidden">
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
                        What I Can Do
                    </motion.span>
                    <h2 className="font-heading text-3xl md:text-5xl font-bold text-text mb-4">
                        Skills
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-brown to-accent mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Hard Skills */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="bg-white rounded-2xl p-8 shadow-warm hover:shadow-warm-lg transition-shadow relative overflow-hidden"
                    >
                        {/* Corner accent */}
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-brown/5 to-transparent rounded-bl-3xl" />

                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brown to-accent flex items-center justify-center shadow-sm">
                                <CodeIcon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="font-heading text-2xl font-semibold text-text">
                                Hard Skills
                            </h3>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-8">
                            {hardSkills.map((skill, i) => (
                                <motion.span
                                    key={skill.name}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    whileHover={{ scale: 1.1 }}
                                    className="px-3 py-1.5 bg-gradient-to-r from-khaki to-khaki/60 text-brown text-sm font-medium rounded-full cursor-default"
                                >
                                    {skill.name}
                                </motion.span>
                            ))}
                        </div>

                        <div>
                            {hardSkills.map((skill, index) => (
                                <SkillBar
                                    key={skill.name}
                                    name={skill.name}
                                    level={skill.level}
                                    delay={0.1 + index * 0.08}
                                    color="from-brown to-accent"
                                />
                            ))}
                        </div>
                    </motion.div>

                    {/* Soft Skills */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="bg-white rounded-2xl p-8 shadow-warm hover:shadow-warm-lg transition-shadow relative overflow-hidden"
                    >
                        {/* Corner accent */}
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-accent/5 to-transparent rounded-bl-3xl" />

                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-brown flex items-center justify-center shadow-sm">
                                <HeartHandshakeIcon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="font-heading text-2xl font-semibold text-text">
                                Soft Skills
                            </h3>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-8">
                            {softSkills.map((skill, i) => (
                                <motion.span
                                    key={skill.name}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    whileHover={{ scale: 1.1 }}
                                    className="px-3 py-1.5 bg-warm-grey/10 text-warm-grey text-sm font-medium rounded-full cursor-default hover:bg-brown/10 hover:text-brown transition-colors"
                                >
                                    {skill.name}
                                </motion.span>
                            ))}
                        </div>

                        <div>
                            {softSkills.map((skill, index) => (
                                <SkillBar
                                    key={skill.name}
                                    name={skill.name}
                                    level={skill.level}
                                    delay={0.1 + index * 0.08}
                                    color="from-accent to-brown"
                                />
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
