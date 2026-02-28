import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DownloadIcon, FileTextIcon, FileIcon, ChevronDownIcon } from 'lucide-react'

export function HeroSection() {
    const [showDownloadMenu, setShowDownloadMenu] = useState(false)
    const [typedQueen, setTypedQueen] = useState('')
    const [showQueenCursor, setShowQueenCursor] = useState(true)
    const [typedText, setTypedText] = useState('')
    const fullQueen = 'Queen'
    const fullText = 'Marketing Management Student'

    useEffect(() => {
        let queenTimeout: ReturnType<typeof setTimeout>
        let subtitleTimeout: ReturnType<typeof setTimeout>

        const typeQueen = () => {
            let i = 0
            setShowQueenCursor(true)
            setTypedQueen('')
            const queenInterval = setInterval(() => {
                if (i <= fullQueen.length) {
                    setTypedQueen(fullQueen.slice(0, i))
                    i++
                } else {
                    clearInterval(queenInterval)
                    // Pause, then erase Queen
                    queenTimeout = setTimeout(() => {
                        let k = fullQueen.length
                        const eraseInterval = setInterval(() => {
                            if (k >= 0) {
                                setTypedQueen(fullQueen.slice(0, k))
                                k--
                            } else {
                                clearInterval(eraseInterval)
                                // Pause then retype
                                queenTimeout = setTimeout(typeQueen, 400)
                            }
                        }, 100)
                    }, 2000)
                }
            }, 150)
        }

        // Start subtitle typing once, then loop Queen forever
        const typeSubtitle = () => {
            let j = 0
            const subtitleInterval = setInterval(() => {
                if (j <= fullText.length) {
                    setTypedText(fullText.slice(0, j))
                    j++
                } else {
                    clearInterval(subtitleInterval)
                }
            }, 60)
        }

        typeQueen()
        subtitleTimeout = setTimeout(typeSubtitle, fullQueen.length * 150 + 200)

        return () => {
            clearTimeout(queenTimeout)
            clearTimeout(subtitleTimeout)
        }
    }, [])

    const scrollToSection = (href: string) => {
        const element = document.getElementById(href)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-beige via-khaki/30 to-warm-white"
        >
            {/* Animated background shapes */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 0.4, scale: 1 }}
                    transition={{ duration: 2, delay: 0.2, ease: 'easeOut' }}
                    className="absolute top-20 right-10 w-64 h-64 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-khaki/60 to-brown/10 blur-3xl"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 0.3, scale: 1 }}
                    transition={{ duration: 2, delay: 0.4, ease: 'easeOut' }}
                    className="absolute bottom-20 left-10 w-48 h-48 md:w-72 md:h-72 rounded-full bg-gradient-to-tr from-brown/10 to-accent/20 blur-2xl"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 0.2, scale: 1 }}
                    transition={{ duration: 2, delay: 0.6, ease: 'easeOut' }}
                    className="absolute top-1/2 left-1/4 w-32 h-32 rounded-full bg-accent/20 blur-xl"
                />

                {/* Floating particles */}
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full bg-brown/20"
                        style={{
                            top: `${20 + i * 12}%`,
                            left: `${10 + i * 15}%`,
                        }}
                        animate={{
                            y: [0, -20, 0],
                            opacity: [0.2, 0.5, 0.2],
                        }}
                        transition={{
                            duration: 3 + i * 0.5,
                            repeat: Infinity,
                            delay: i * 0.4,
                        }}
                    />
                ))}

                {/* Decorative grid pattern */}
                <div className="absolute inset-0 opacity-[0.03]" style={{
                    backgroundImage: 'radial-gradient(circle, #8B7355 1px, transparent 1px)',
                    backgroundSize: '30px 30px',
                }} />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-32">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                    <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-text leading-[1.1] mb-2">
                        Christine{' '}
                        <span className="inline-block min-w-[1ch]">
                            {typedQueen}
                            {showQueenCursor && (
                                <motion.span
                                    animate={{ opacity: [1, 0, 1] }}
                                    transition={{ repeat: Infinity, duration: 0.8 }}
                                    className="inline-block w-[3px] h-[0.8em] bg-brown/70 ml-0.5 align-middle"
                                />
                            )}
                        </span>
                    </h1>
                    <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-6">
                        <span className="bg-gradient-to-r from-brown via-accent to-brown bg-clip-text text-transparent">Dayola</span>
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="text-lg md:text-xl text-warm-grey max-w-2xl mx-auto mb-4 leading-relaxed"
                >
                    <span className="inline-block border-r-2 border-brown/60">
                        {typedText}
                    </span>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="text-base md:text-lg text-warm-grey/80 max-w-xl mx-auto mb-10 leading-relaxed"
                >
                    Bachelor of Science in Business Administration - Marketing Management at PUP Quezon City — seeking to utilize my skills
                    and contribute to success while growing in my career.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <motion.button
                        onClick={() => scrollToSection('projects')}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 bg-gradient-to-r from-brown to-brown-dark text-white font-medium rounded-2xl shadow-warm hover:shadow-warm-lg transition-shadow"
                    >
                        View Projects
                    </motion.button>
                    <motion.button
                        onClick={() => scrollToSection('contact')}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 border-2 border-brown text-brown font-medium rounded-2xl hover:bg-brown/5 transition-colors"
                    >
                        Contact Me
                    </motion.button>

                    {/* Download Dropdown */}
                    <div className="relative">
                        <motion.button
                            onClick={() => setShowDownloadMenu(!showDownloadMenu)}
                            onBlur={() => setTimeout(() => setShowDownloadMenu(false), 200)}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-gradient-to-r from-accent to-brown text-white font-medium rounded-2xl shadow-warm hover:shadow-warm-lg transition-shadow flex items-center gap-2"
                        >
                            <DownloadIcon className="w-4 h-4" />
                            Download
                            <ChevronDownIcon className={`w-4 h-4 transition-transform duration-300 ${showDownloadMenu ? 'rotate-180' : ''}`} />
                        </motion.button>

                        <AnimatePresence>
                            {showDownloadMenu && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute top-full mt-2 left-0 right-0 bg-white rounded-xl shadow-warm-lg border border-brown/10 overflow-hidden z-20"
                                >
                                    <a
                                        href="/CV-DAYOLA.pdf"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-3 px-4 py-3 hover:bg-beige transition-colors text-left"
                                    >
                                        <FileTextIcon className="w-4 h-4 text-brown" />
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
                                        className="flex items-center gap-3 px-4 py-3 hover:bg-beige transition-colors text-left"
                                    >
                                        <FileIcon className="w-4 h-4 text-brown" />
                                        <div>
                                            <p className="text-sm font-medium text-text">Resume</p>
                                            <p className="text-xs text-warm-grey">PDF Document</p>
                                        </div>
                                    </a>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="w-6 h-10 border-2 border-brown/30 rounded-full flex items-start justify-center p-2"
                >
                    <motion.div
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-1.5 h-3 bg-brown/50 rounded-full"
                    />
                </motion.div>
            </motion.div>
        </section>
    )
}
