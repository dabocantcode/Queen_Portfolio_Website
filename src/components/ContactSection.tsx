import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    MailIcon,
    PhoneIcon,
    DownloadIcon,
    FileTextIcon,
    FileIcon,
    ChevronDownIcon,
    ArrowUpIcon,
    HeartIcon,
    FacebookIcon,
    InstagramIcon,
    MessageCircleIcon,
    SparklesIcon,
} from 'lucide-react'

const contactItems = [
    { icon: MailIcon, label: 'Email', value: 'dchristinequeen@gmail.com', href: 'mailto:dchristinequeen@gmail.com' },
    { icon: MailIcon, label: 'Email', value: 'christinequeendayola@gmail.com', href: 'mailto:christinequeendayola@gmail.com' },
    { icon: PhoneIcon, label: 'Viber / WhatsApp', value: '09673370004', href: 'tel:09673370004' },
]

const socialLinks = [
    { icon: FacebookIcon, label: 'Facebook', href: 'https://www.facebook.com/share/1G5zWT5gzG/?mibextid=wwXIfr' },
    { icon: InstagramIcon, label: 'Instagram', href: 'https://www.instagram.com/queen_ysaaa?igsh=Y3ppYnhya3NmbDQ2' },
]

const navLinks = [
    { label: 'Home', href: 'home' },
    { label: 'About', href: 'about' },
    { label: 'Education', href: 'education' },
    { label: 'Experience', href: 'experience' },
    { label: 'Leadership', href: 'leadership' },
    { label: 'Skills', href: 'skills' },
    { label: 'Awards', href: 'awards' },
    { label: 'Projects', href: 'projects' },
]

export function ContactSection() {
    const [showDownloadMenu, setShowDownloadMenu] = useState(false)

    const scrollToSection = (href: string) => {
        const element = document.getElementById(href)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <section id="contact" className="bg-beige relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-brown/5 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-40 left-0 w-72 h-72 bg-gradient-to-tr from-accent/5 to-transparent rounded-full blur-3xl" />

            {/* Contact Section */}
            <div className="py-24 md:py-32 relative z-10">
                <div className="max-w-5xl mx-auto px-6">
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
                            Let's Connect
                        </motion.span>
                        <h2 className="font-heading text-3xl md:text-5xl font-bold text-text mb-4">
                            Get In Touch
                        </h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-brown to-accent mx-auto rounded-full mb-6" />
                        <p className="text-warm-grey max-w-xl mx-auto">
                            Interested in working together or want to discuss opportunities?
                            Feel free to reach out – I'd love to hear from you!
                        </p>
                    </motion.div>

                    {/* Main contact card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="max-w-2xl mx-auto"
                    >
                        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-warm hover:shadow-warm-lg transition-shadow relative overflow-hidden">
                            {/* Corner accents */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-brown/5 to-transparent rounded-bl-3xl" />
                            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-accent/5 to-transparent rounded-tr-3xl" />

                            <div className="relative z-10">
                                {/* Header inside card */}
                                <div className="flex items-center gap-2 mb-8 justify-center">
                                    <SparklesIcon className="w-5 h-5 text-accent" />
                                    <p className="text-sm font-medium text-warm-grey tracking-wide uppercase">Reach me via</p>
                                    <SparklesIcon className="w-5 h-5 text-accent" />
                                </div>

                                {/* Email Section */}
                                <div className="space-y-3 mb-8">
                                    {contactItems.map((item, i) => (
                                        <motion.a
                                            key={i}
                                            href={item.href}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.4, delay: i * 0.1 }}
                                            whileHover={{ x: 6, backgroundColor: 'rgba(139, 115, 85, 0.04)' }}
                                            className="flex items-center gap-4 p-3.5 rounded-2xl transition-all group"
                                        >
                                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brown/10 to-accent/10 flex items-center justify-center group-hover:from-brown group-hover:to-accent group-hover:text-white transition-all text-brown shrink-0">
                                                <item.icon className="w-5 h-5" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-xs text-warm-grey">{item.label}</p>
                                                <p className="text-sm font-medium text-text truncate">{item.value}</p>
                                            </div>
                                        </motion.a>
                                    ))}

                                    {/* Viber & WhatsApp note */}
                                    <div className="flex items-center gap-2 pl-[4.25rem]">
                                        <MessageCircleIcon className="w-3.5 h-3.5 text-warm-grey/50" />
                                        <span className="text-xs text-warm-grey/60">Available on Viber & WhatsApp</span>
                                    </div>
                                </div>

                                {/* Divider */}
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="flex-1 h-px bg-gradient-to-r from-transparent to-brown/10" />
                                    <span className="text-xs text-warm-grey/50 uppercase tracking-widest">Socials</span>
                                    <div className="flex-1 h-px bg-gradient-to-l from-transparent to-brown/10" />
                                </div>

                                {/* Social Links */}
                                <div className="flex items-center justify-center gap-4 mb-8">
                                    {socialLinks.map((social, i) => (
                                        <motion.a
                                            key={social.label}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            initial={{ opacity: 0, y: 15 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                                            whileHover={{ scale: 1.08, y: -3 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="flex items-center gap-2.5 px-6 py-3 rounded-xl bg-beige/60 border border-brown/5 text-warm-grey hover:text-white hover:bg-gradient-to-br hover:from-brown hover:to-accent hover:border-transparent hover:shadow-warm-lg transition-all"
                                        >
                                            <social.icon className="w-5 h-5" />
                                            <span className="text-sm font-medium">{social.label}</span>
                                        </motion.a>
                                    ))}
                                </div>

                                {/* Divider */}
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="flex-1 h-px bg-gradient-to-r from-transparent to-brown/10" />
                                    <span className="text-xs text-warm-grey/50 uppercase tracking-widest">Documents</span>
                                    <div className="flex-1 h-px bg-gradient-to-l from-transparent to-brown/10" />
                                </div>

                                {/* Download CV / Resume Dropdown */}
                                <div className="flex items-center justify-center">
                                    <div className="relative">
                                        <motion.button
                                            onClick={() => setShowDownloadMenu(!showDownloadMenu)}
                                            onBlur={() => setTimeout(() => setShowDownloadMenu(false), 200)}
                                            whileHover={{ scale: 1.04, y: -2 }}
                                            whileTap={{ scale: 0.96 }}
                                            className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-brown to-accent text-white font-medium rounded-xl shadow-warm hover:shadow-warm-lg transition-all"
                                        >
                                            <DownloadIcon className="w-4 h-4" />
                                            Download CV / Resume
                                            <ChevronDownIcon className={`w-4 h-4 transition-transform duration-300 ${showDownloadMenu ? 'rotate-180' : ''}`} />
                                        </motion.button>

                                        <AnimatePresence>
                                            {showDownloadMenu && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="absolute bottom-full mb-2 left-0 right-0 bg-white rounded-xl shadow-warm-lg border border-brown/10 overflow-hidden z-20"
                                                >
                                                    <a
                                                        href="/CV-DAYOLA.pdf"
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-3 px-4 py-3 hover:bg-beige transition-colors text-left group"
                                                    >
                                                        <div className="w-8 h-8 rounded-lg bg-brown/10 flex items-center justify-center group-hover:bg-brown/20 transition-colors">
                                                            <FileTextIcon className="w-4 h-4 text-brown" />
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-medium text-text">Curriculum Vitae</p>
                                                            <p className="text-xs text-warm-grey">PDF Document</p>
                                                        </div>
                                                    </a>
                                                    <div className="h-px bg-brown/10" />
                                                    <a
                                                        href="/Resume-Dayola.pdf"
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-3 px-4 py-3 hover:bg-beige transition-colors text-left group"
                                                    >
                                                        <div className="w-8 h-8 rounded-lg bg-brown/10 flex items-center justify-center group-hover:bg-brown/20 transition-colors">
                                                            <FileIcon className="w-4 h-4 text-brown" />
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-medium text-text">Resume</p>
                                                            <p className="text-xs text-warm-grey">PDF Document</p>
                                                        </div>
                                                    </a>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Footer */}
            <footer className="border-t border-brown/10 py-8 relative z-10">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        {/* Footer Brand */}
                        <div className="flex items-center gap-3">
                            <span className="font-heading text-xl font-bold">
                                <span className="text-brown">C</span>
                                <span className="text-text">Q</span>
                                <span className="text-accent">D</span>
                            </span>
                            <div className="w-px h-5 bg-brown/20" />
                            <p className="text-sm text-warm-grey">
                                © {new Date().getFullYear()} Christine Queen Dayola
                            </p>
                        </div>

                        {/* Footer Navigation */}
                        <nav className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
                            {navLinks.map((link) => (
                                <button
                                    key={link.href}
                                    onClick={() => scrollToSection(link.href)}
                                    className="text-sm text-warm-grey hover:text-brown transition-colors"
                                >
                                    {link.label}
                                </button>
                            ))}
                        </nav>

                        {/* Back to top */}
                        <motion.button
                            onClick={() => scrollToSection('home')}
                            whileHover={{ scale: 1.1, y: -2 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-10 h-10 rounded-xl bg-white shadow-warm flex items-center justify-center text-brown hover:bg-brown hover:text-white transition-all"
                            aria-label="Back to top"
                        >
                            <ArrowUpIcon className="w-4 h-4" />
                        </motion.button>
                    </div>

                    {/* Made with love */}
                    <div className="flex items-center justify-center gap-1.5 mt-6 text-xs text-warm-grey/60">
                        <span>Made with</span>
                        <HeartIcon className="w-3 h-3 text-brown/40" />
                        <span>by Christine Queen Dayola</span>
                    </div>
                </div>
            </footer>
        </section>
    )
}
