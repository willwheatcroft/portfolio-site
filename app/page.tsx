'use client';

import Image from 'next/image'
import { useEffect, useMemo, useRef, useState } from 'react'
import githubLogo from '@/images/logos/github.svg'
import linkedinLogo from '@/images/logos/linkedin.svg'
import mailIcon from '@/images/logos/mail.svg'
import fileIcon from '@/images/logos/file.svg'
import WavingEmoji from '@/components/WavingEmoji'
import Project from '@/components/Project';
import ProjectModal from '@/components/ProjectModal'
import data from '@/data'
import iconmap from '@/iconmap'
import SkillIcon from '@/components/SkillIcon'
import ContactForm from '@/components/ContactForm'

const sectionHeadingClass = "mb-6 text-xs uppercase tracking-[0.3em] text-zinc-500";

export default function Home() {
  const [itemsPerView, setItemsPerView] = useState(1);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const modalTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function handleResize() {
      setItemsPerView(window.innerWidth >= 1024 ? 2 : 1);
    }
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxStart = Math.max(0, data.length - itemsPerView);

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxStart));
  }, [maxStart]);

  const totalSections = Math.ceil(data.length / itemsPerView);
  const dotTargets = useMemo(
    () =>
      Array.from({ length: totalSections }, (_, section) =>
        Math.min(section * itemsPerView, maxStart)
      ),
    [itemsPerView, maxStart, totalSections]
  );
  const currentSection = dotTargets.reduce(
    (active, target, sectionIndex) =>
      currentIndex >= target ? sectionIndex : active,
    0
  );

  function handlePrevious() {
    setCurrentIndex((prev) => Math.max(0, prev - itemsPerView));
  }
  function handleNext() {
    setCurrentIndex((prev) => Math.min(maxStart, prev + itemsPerView));
  }

  function handleOpenProject(projectData: any, element: HTMLDivElement) {
    modalTriggerRef.current = element;
    setSelectedProject(projectData);
  }

  const projectElements = data.map((project, index) => {
    const isVisible = index >= currentIndex && index < currentIndex + itemsPerView;
    return (
      <div
        key={project.id}
        className={`w-full shrink-0 px-2 ${itemsPerView === 2 ? 'lg:basis-1/2' : 'basis-full'}`}
        aria-hidden={!isVisible || undefined}
      >
        <Project
          {...project}
          hidden={!isVisible}
          onOpen={handleOpenProject}
        />
      </div>
    );
  });

  const order = [20, 12, 10, 1, 19, 23, 3, 15, 11, 17, 9, 18, 14, 2, 8, 7];
  const skills = order
    .map((id) => iconmap.find((icon) => icon.id === id))
    .filter((icon): icon is (typeof iconmap)[number] => Boolean(icon))
    .map((icon) => (
      <SkillIcon key={icon.id} {...icon} />
    ));

  return (
    <div className="relative min-h-screen bg-zinc-950 font-sans text-zinc-400 overflow-x-hidden">

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Background */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 40% at 50% -10%, rgba(14,165,233,0.13), transparent)' }} />
      </div>

      {/* Nav Bar */}
      <nav className="fixed top-4 left-1/2 z-50 -translate-x-1/2" aria-label="Primary">
        <div className="flex gap-8 px-8 py-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 shadow-xl text-sm text-zinc-400">
          {['about', 'projects', 'skills', 'contact'].map((s) => (
            <a
              key={s}
              href={`#${s}`}
              className="capitalize hover:text-white transition-colors duration-200"
            >
              {s}
            </a>
          ))}
        </div>
      </nav>

      {/* ── Main Content ── */}
      <main id="main-content" className="relative z-10 mx-auto max-w-5xl px-6 sm:px-16 pt-24">

        {/* ABOUT */}
        <section id="about" className="flex flex-col py-16 sm:py-20 scroll-mt-24">
          <div className="mb-2">
            <p className="flex items-center gap-2 text-2xl mb-4 text-zinc-300">
              <WavingEmoji /> Hi, I'm...
            </p>
            <h1 className="text-7xl sm:text-8xl font-bold tracking-tight text-white leading-none">
              Will<br />Wheatcroft
            </h1>
          </div>

          <div className="mb-6 max-w-2xl flex flex-nowrap items-stretch gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-3 [&::-webkit-scrollbar]:hidden">
            <a
              href="https://github.com/willwheatcroft"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-w-0 shrink-0 items-center gap-2 rounded-lg border border-white/15 bg-transparent px-3 py-2 text-xs uppercase tracking-[0.2em] text-zinc-300 transition hover:border-white/30 hover:text-white"
            >
              <Image
                src={githubLogo}
                alt=""
                width={14}
                height={14}
                className="shrink-0 opacity-90 invert"
              />
              <span className="truncate">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/will-wheatcroft-8173b9297/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-white/15 bg-transparent px-3 py-2 text-xs uppercase tracking-[0.2em] text-zinc-300 transition hover:border-white/30 hover:text-white"
            >
              <Image
                src={linkedinLogo}
                alt=""
                width={14}
                height={14}
                className='shrink-0 opacity-90 invert'
              />
              <span className="truncate ml-0.5">LinkedIn</span>
            </a>
            <a
              href="/Will_Wheatcroft_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center rounded-lg border border-white/15 bg-transparent px-3 py-2 text-xs uppercase tracking-[0.2em] text-zinc-300 transition hover:border-white/30 hover:text-white"
            >
              <Image
                src={fileIcon}
                alt=""
                width={14}
                height={14}
                className='shrink-0 opacity-90 invert'
              />
              <span className="truncate ml-1">CV</span>
            </a>
            <a
              href="mailto:willnw2324@gmail.com"
              className="inline-flex w-fit items-center rounded-lg border border-white/15 bg-transparent px-3 py-2 text-xs uppercase tracking-[0.2em] text-zinc-300 transition hover:border-white/30 hover:text-white"
            >
              <Image
                src={mailIcon}
                alt=""
                width={14}
                height={14}
                className='shrink-0 opacity-90 invert'
              />
              <span className="truncate ml-1">Email</span>
            </a>
          </div>

          {/* Description */}
          <div className="relative max-w-full overflow-hidden rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-xl py-16 px-6 sm:px-16 lg:px-32">
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/10 to-transparent opacity-30" />
            <p className="relative text-zinc-300 leading-relaxed text-lg">
              I am a 2nd year Computer Science student at the University of Leicester who enjoys building full-stack personal projects and taking part in hackathons. Welcome to my portfolio site!
            </p>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-4 sm:py-8 scroll-mt-24">
          <h2 className={sectionHeadingClass}>// projects</h2>

          <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-xl p-6">
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/10 to-transparent opacity-20" />

            <div className="relative flex items-center gap-4">
              {/* Arrows */}
              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className="shrink-0 rounded-full w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 text-zinc-300 hover:bg-white/10 hover:text-white transition disabled:cursor-not-allowed disabled:opacity-30"
                aria-label="Previous projects"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.79 15.29a1 1 0 0 1-1.42 0l-5-5a1 1 0 0 1 0-1.42l5-5a1 1 0 0 1 1.42 1.42L8.42 10l4.37 4.29a1 1 0 0 1 0 1.42z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              <div className="w-full overflow-x-hidden overflow-y-visible py-2">
                <div
                  className="flex w-full transition-transform duration-300 ease-out"
                  style={{ transform: `translateX(-${(currentIndex * 100) / itemsPerView}%)` }}
                >
                  {projectElements}
                </div>
              </div>

              <button
                type="button"
                onClick={handleNext}
                disabled={currentIndex >= maxStart}
                className="shrink-0 rounded-full w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 text-zinc-300 hover:bg-white/10 hover:text-white transition disabled:cursor-not-allowed disabled:opacity-30"
                aria-label="Next projects"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    fillRule="evenodd"
                    d="M7.21 4.71a1 1 0 0 1 1.42 0l5 5a1 1 0 0 1 0 1.42l-5 5a1 1 0 0 1-1.42-1.42L11.58 10 7.21 5.71a1 1 0 0 1 0-1.42z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>

            {/* Nav Dots */}
            <div className="mt-6 flex justify-center gap-1" role="group" aria-label="Project carousel pagination">
              {dotTargets.map((targetIndex, sectionIndex) => (
                <button
                  key={targetIndex}
                  type="button"
                  onClick={() => setCurrentIndex(targetIndex)}
                  aria-label={`Go to project section ${sectionIndex + 1}`}
                  aria-current={sectionIndex === currentSection ? "true" : undefined}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full transition-colors duration-200"
                >
                  <span
                    aria-hidden="true"
                    className={`block rounded-full transition-all duration-300 ${
                      sectionIndex === currentSection
                        ? 'h-2 w-6 bg-white'
                        : 'h-2 w-2 bg-zinc-500 hover:bg-zinc-400'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-4 sm:py-8 scroll-mt-24">
          <h2 className={sectionHeadingClass}>// skills</h2>

          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2 w-full">
            {skills}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-4 sm:py-8 pb-24 scroll-mt-24">
          <h2 className={sectionHeadingClass}>// contact</h2>

          <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-xl p-8 sm:p-10">
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/10 to-transparent opacity-20" />
            <div className="relative">
              <p className="text-zinc-400 text-lg mb-8">Want to get in touch? Fill in the form below.</p>
              <ContactForm />
            </div>
          </div>
        </section>

      </main>
      <ProjectModal
        isOpen={selectedProject !== null}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        returnFocusRef={modalTriggerRef}
      />
    </div>
  );
}
