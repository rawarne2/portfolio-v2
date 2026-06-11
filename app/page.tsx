'use client';
import React, { useEffect, useMemo, useState } from 'react';
import AboutMe from './components/AboutMe';
import { Blogs } from './components/Blogs';
import Experience from './components/Experience';
import Footer from './components/Footer';
import NavBar from './components/NavBar';
import { Projects } from './components/Projects';
import Skills from './components/Skills';
import { sections } from './lib/schema';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>('about-me');
  // a stable map of ref objects, one per section; the map itself is plain
  // state created once, so reading it during render is safe
  const sectionRefs = useMemo(
    () =>
      sections.reduce((acc, section) => {
        acc[section.id] = React.createRef<HTMLDivElement>();
        return acc;
      }, {} as { [key: string]: React.RefObject<HTMLDivElement> }),
    []
  );
  const router = useRouter();

  useEffect(() => {
    // always start at about-me section
    router.push('#about-me', {
      scroll: false,
    });
    window.scrollTo({
      top: 0,
      behavior: 'instant',
    });

    // observer for active section in header
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setActiveSection(entry.target.id);
          router.push(`#${entry.target.id}`, {
            scroll: false,
          });
        }
      },
      // single low threshold: sections taller than the viewport never reach
      // high intersection ratios, so 0.1 is the only value that fires reliably
      { threshold: 0.1 }
    );
    for (const section of Object.values(sectionRefs)) {
      observer.observe(section?.current as HTMLDivElement);
    }
    return () => {
      if (observer) {
        observer.disconnect();
      }
    };
  }, [router, sectionRefs]);

  // set active section and scroll to it when clicking section in header
  const handleHeaderClick = (sectionId: string) => {
    setActiveSection(sectionId);
    sectionRefs[sectionId]?.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
    router.push(`#${sectionId}`);
  };

  return (
    <main className='mx-auto flex max-w-screen-lg flex-col items-center px-4 pt-24 sm:px-6'>
      <NavBar
        handleHeaderClick={handleHeaderClick}
        activeSection={activeSection}
      />
      <AboutMe sectionRef={sectionRefs['about-me']} />
      <Experience sectionRef={sectionRefs['experience']} />
      <Projects sectionRef={sectionRefs['projects']} />
      <Blogs sectionRef={sectionRefs['blogs']} />
      <Skills sectionRef={sectionRefs['skills']} />
      <Footer />
    </main>
  );
}
