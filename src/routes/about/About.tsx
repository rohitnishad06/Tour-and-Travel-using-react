import Hero from "../../components/hero/Hero";
import Navbar from "../../components/navbar/Navbar";
import AboutImg from '../../assets/ramghat.jpg';
import Footer from "../../components/footer/Footer";
import AboutContainer from "../../components/aboutontainer/AboutContainer";

function About(){
    return(
        <>
        <Navbar/>
        <Hero 
            cName="hero-mid"
            heroImg={AboutImg}
            title="About Us"
            text=""
            buttonText=""
            url=""
            btnClass="hide"
            />
            <AboutContainer/>
            <Footer/>
        </>
    )
}
export default About;