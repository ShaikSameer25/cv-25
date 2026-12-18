import { useCallback, useState } from "react";
import { About } from "./components/About";
import { BlogModal } from "./components/BlogModal";
import { Blogs } from "./components/Blogs";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { SideNav } from "./components/SideNav";
import { ThemeToggle } from "./components/ThemeToggle";
import { Timeline } from "./components/Timeline";
import { useScrollSpyAndReveals } from "./hooks/useScrollSpy";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useScrollSpyAndReveals();
  const [selectedBlog, setSelectedBlog] = useState(null);

  const handleCloseModal = useCallback(() => {
    setSelectedBlog(null);
  }, []);

  return (
    <>
      <ThemeToggle theme={theme} onToggle={toggleTheme} />
      <SideNav activeSection={activeSection} />

      <main>
        <Hero theme={theme} />
        <About />
        <Timeline />
        <Projects />
        <Blogs onSelectBlog={setSelectedBlog} />
        <Contact />
      </main>

      <Footer />
      <BlogModal post={selectedBlog} onClose={handleCloseModal} />
    </>
  );
}
