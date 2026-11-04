'use client';
import React, { useEffect, useMemo, useState } from 'react';
import Footer from './components/Footer';
import NavBar from './components/NavBar';
import { sectionComponents } from './components/sectionRegistry';
import { sections } from './lib/schema';
import { useRouter } from 'next/navigation';
import { MotionConfig } from 'motion/react';

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>('about-me');
  // a stable map of ref objects, one per section; the map itself is plain
  // state created once, so reading it during render is safe
  const sectionRefs = useMemo(
    () =>
      sections.reduce(
        (acc, section) => {
          acc[section.id] = React.createRef<HTMLDivElement>();
          return acc;
        },
        {} as { [key: string]: React.RefObject<HTMLDivElement> },
      ),
    [],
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
      // watch a band from below the nav + scroll-margin (100px) to
      // mid-viewport: a section becomes active when it enters the band, so a
      // short section isn't overridden by the next one peeking in, and after a
      // nav click the previous section's last pixels don't steal it back
      { rootMargin: '-100px 0px -50% 0px', threshold: 0 },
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
    // reducedMotion='user': under prefers-reduced-motion, reveals drop their
    // transform and keep only the opacity fade
    <MotionConfig reducedMotion='user'>
      <main className='mx-auto flex max-w-screen-lg flex-col items-center px-4 pt-16 sm:px-6'>
        <NavBar
          handleHeaderClick={handleHeaderClick}
          activeSection={activeSection}
        />
        {sections.map((section) => {
          const Section = sectionComponents[section.id];
          return (
            <Section key={section.id} sectionRef={sectionRefs[section.id]} />
          );
        })}
        <Footer />
      </main>
    </MotionConfig>
  );
}
