import Nav from "@/components/Nav/Nav";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Cursor from "@/components/ui/Cursor";
import Footer from "@/components/Footer/Footer";
import CommandCenter from "@/components/CommandCenter/CommandCenter";

export default function ProjectsLayout({ children }) {
  return (
    <>
      <Cursor />
      <ScrollProgress />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <CommandCenter />
    </>
  );
}
