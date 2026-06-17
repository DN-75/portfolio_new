import {Navbar} from "../components/Navbar.tsx";
import HeroSection from "../components/HeroSection.tsx";
import AboutSection from "../components/AboutSection.tsx";
import SkillsSection from "../components/SkillsSection.tsx";
import ProjectsSection from "../components/ProjectsSection.tsx";
import ExperienceSection from "../components/ExperienceSection.tsx";
import EducationSection from "../components/EducationSection.tsx";
import BlogSection from "../components/BlogSection.tsx";
import ContactSection from "../components/ContactSection.tsx";
import {Footer} from "../components/Footer.tsx";

export default function Home(){
    return(
        <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-foreground selection:text-background">
            <Navbar/>
            <main>
                <HeroSection/>
                <AboutSection/>
                <SkillsSection/>
                <ProjectsSection/>
                <ExperienceSection/>
                <EducationSection/>
                <BlogSection/>
                <ContactSection/>
            </main>
            <Footer/>
        </div>
    )
}