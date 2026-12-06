import React, { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { trackSectionView } from './utils/analytics';

gsap.registerPlugin(ScrollTrigger);

function App() {
    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let lenis = null;
        let rafCb = null;

        if (!prefersReducedMotion) {
            lenis = new Lenis({
                duration: 0.9,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smoothTouch: false,
            });

            lenis.on('scroll', ScrollTrigger.update);
            rafCb = (time) => lenis.raf(time * 1000);
            gsap.ticker.add(rafCb);
            gsap.ticker.lagSmoothing(0);
        }

        const handleAnchorClick = function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const target = document.querySelector(targetId);
                if (target) {
                    if (lenis) {
                        lenis.scrollTo(target, { offset: -72 });
                    } else {
                        target.scrollIntoView({ behavior: 'auto' });
                    }
                }
            }
        };

        const anchors = document.querySelectorAll('a[href^="#"]');
        anchors.forEach(anchor => anchor.addEventListener('click', handleAnchorClick));

        // GA4 Section View Tracking (fires once per section per visit)
        const viewedSections = new Set();
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    if (id && !viewedSections.has(id)) {
                        viewedSections.add(id);
                        trackSectionView(id);
                    }
                }
            });
        }, { threshold: 0.35 });

        const sectionElements = document.querySelectorAll('section[id]');
        sectionElements.forEach(sec => sectionObserver.observe(sec));

        return () => {
            if (rafCb) gsap.ticker.remove(rafCb);
            if (lenis) lenis.destroy();
            anchors.forEach(anchor => anchor.removeEventListener('click', handleAnchorClick));
            sectionObserver.disconnect();
        };
    }, []);

    return (
        <div className="App">
            <Navbar />
            <main>
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Skills />
                <Education />
                <Achievements />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}

export default App;
