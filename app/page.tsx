import WavingEmoji from '@/components/WavingEmoji';
import Project from '@/components/Project';
import test from '@/images/test_img.png';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="relative flex min-h-screen w-full max-w-5xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start text-zinc-600 dark:text-zinc-400">
        <nav className="absolute right-8 top-8 flex gap-6 text-sm font-medium text-zinc-700 dark:text-zinc-200">
          <a href="#about" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
            About
          </a>
          <a href="#projects" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
            Projects
          </a>
          <a href="#skills" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
            Skills
          </a>
          <a href="#contact" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
            Contact
          </a>
        </nav>
        <section id="about">
          <div className="mx-16 flex flex-col items-center gap-6 text-center sm:items-start sm:text-left text-lg">
            <p className="flex text-3xl"><WavingEmoji />Hi, I'm...</p>
            <h1 className="ml-8 my-16 text-6xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50 sm:items-center sm:text-center">
              Will Wheatcroft
            </h1>
            <p>
              Welcome to my personal site! I'm a second year Computer Science student at the - University of Leicester. I am a full stack developer with multiple coding projects under my belt.
            
              When im not coding, i am constantly honing my - piano skills or - producing music
            </p>
          </div>
        </section>
        <section id="projects">
          <h2>
            Projects
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <Project title="Test 1" image={test} />
            <Project title="Test 2" image={test} />
          </div>
          
        </section>
        <section id="skills">
          <h2>
            Skills
          </h2>
        </section>
        <section id="contact">
          <h2>
            Contact
          </h2>
        </section>
      </main>
    </div>
  );
}
