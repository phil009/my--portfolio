import About from "./components/about";
import Contact from "./components/contact";
import Cursor from "./components/cursor";
import Experience from "./components/experience";
import Header from "./components/header";
import Hero from "./components/hero";
import Preloader from "./components/preloader";
import Services from "./components/services";
import { SideRail, TalkBadge } from "./components/side-rail";
import Stack from "./components/stack";
import Work from "./components/work";

export default function Home() {
    return (
        <>
            <Preloader />
            <Header />
            <SideRail />
            <TalkBadge />
            <main>
                <Hero />
                <About />
                <Services />
                <Work />
                <Experience />
                <Stack />
                <Contact />
            </main>
            <div className="grain" aria-hidden />
            <Cursor />
        </>
    );
}
