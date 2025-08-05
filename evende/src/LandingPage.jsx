import About from "./LandingPageComponents/About";
import Hero from "./LandingPageComponents/Hero";
import Services from "./LandingPageComponents/Services";
import Questions from "./LandingPageComponents/FAQ";
import Footer from "./LandingPageComponents/Footer";
import Contact from "./LandingPageComponents/Contact";

export default function LandingPage()
{
    return(      
        <>
            <Hero/>
            <About/>
            <Services/>
            <Questions/>
            <Contact/>
            <Footer/>
        </>
    )
}