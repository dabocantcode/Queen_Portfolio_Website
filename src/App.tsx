import React from 'react'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { EducationSection } from './components/EducationSection'
import { ExperienceSection } from './components/ExperienceSection'
import { LeadershipSection } from './components/LeadershipSection'
import { SkillsSection } from './components/SkillsSection'
import { AwardsSection } from './components/AwardsSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ContactSection } from './components/ContactSection'
export function App() {
    return (
        <div className="min-h-screen bg-warm-white font-body">
            <Navbar />
            <main>
                <HeroSection />
                <AboutSection />
                <EducationSection />
                <ExperienceSection />
                <LeadershipSection />
                <SkillsSection />
                <AwardsSection />
                <ProjectsSection />
                <ContactSection />
            </main>
        </div>
    )
}
