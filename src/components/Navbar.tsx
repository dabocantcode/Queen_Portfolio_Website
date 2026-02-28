import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MenuIcon, XIcon } from 'lucide-react'

const navLinks = [
    { label: 'Home', href: 'home' },
    { label: 'About Me', href: 'about' },
    { label: 'Education', href: 'education' },
    { label: 'Experience', href: 'experience' },
    { label: 'Leadership', href: 'leadership' },
    { label: 'Skills', href: 'skills' },
    { label: 'Awards', href: 'awards' },
    { label: 'Projects', href: 'projects' },
    { label: 'Contact', href: 'contact' },
]

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [activeSection, setActiveSection] = useState('home')
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
            const sections = navLinks.map((link) =>
                document.getElementById(link.href),
            )
            const scrollPosition = window.scrollY + 100
            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i]
                if (section && section.offsetTop <= scrollPosition) {
                    setActiveSection(navLinks[i].href)
                    break
                }
            }
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToSection = (href: string) => {
        const element = document.getElementById(href)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
        setIsMobileMenuOpen(false)
    }

    return (
        <>
            <motion.nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-warm border-b border-brown/5' : 'bg-transparent'}`}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
                <div className="max-w-6xl mx-auto px-6">
                    <div className="flex items-center justify-between h-16 md:h-20">
                        <motion.button
                            onClick={() => scrollToSection('home')}
                            className="relative group"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span className="font-heading text-2xl md:text-3xl font-bold tracking-wider">
                                <span className="text-brown">C</span>
                                <span className="text-text">Q</span>
                                <span className="text-accent">D</span>
                            </span>
                            <motion.div
                                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-brown via-accent to-brown/50 rounded-full origin-left"
                                initial={{ scaleX: 0 }}
                                whileHover={{ scaleX: 1 }}
                                transition={{ duration: 0.3 }}
                            />
                        </motion.button>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center space-x-1">
                            {navLinks.map((link) => (
                                <button
                                    key={link.href}
                                    onClick={() => scrollToSection(link.href)}
                                    className={`px-3 py-2 text-sm font-medium transition-all duration-300 relative ${activeSection === link.href ? 'text-brown' : 'text-warm-grey hover:text-brown'}`}
                                >
                                    {link.label}
                                    {activeSection === link.href && (
                                        <motion.div
                                            layoutId="activeSection"
                                            className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-brown to-accent rounded-full"
                                            transition={{
                                                type: 'spring',
                                                stiffness: 380,
                                                damping: 30,
                                            }}
                                        />
                                    )}
                                </button>
                            ))}
                        </div>

                        {/* Mobile Menu Button */}
                        <motion.button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden p-2 text-text hover:text-brown transition-colors"
                            aria-label="Toggle menu"
                            whileTap={{ scale: 0.9 }}
                        >
                            <AnimatePresence mode="wait">
                                {isMobileMenuOpen ? (
                                    <motion.div
                                        key="close"
                                        initial={{ rotate: -90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: 90, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <XIcon className="w-6 h-6" />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="menu"
                                        initial={{ rotate: 90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: -90, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <MenuIcon className="w-6 h-6" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="fixed inset-y-0 right-0 w-72 bg-white/95 backdrop-blur-xl shadow-warm-xl z-50 lg:hidden"
                    >
                        <div className="flex flex-col pt-24 px-6">
                            <div className="text-center mb-6">
                                <span className="font-heading text-3xl font-bold">
                                    <span className="text-brown">C</span>
                                    <span className="text-text">Q</span>
                                    <span className="text-accent">D</span>
                                </span>
                            </div>
                            <div className="w-full h-px bg-gradient-to-r from-transparent via-brown/20 to-transparent mb-4" />
                            {navLinks.map((link, index) => (
                                <motion.button
                                    key={link.href}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    onClick={() => scrollToSection(link.href)}
                                    className={`py-3 text-left text-lg font-medium border-b border-beige/50 transition-all duration-300 ${activeSection === link.href ? 'text-brown pl-2' : 'text-warm-grey hover:text-brown hover:pl-2'}`}
                                >
                                    {link.label}
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
                    />
                )}
            </AnimatePresence>
        </>
    )
}
