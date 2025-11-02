import Hero from "../../components/hero/Hero";
import Navbar from "../../components/navbar/Navbar";
import ContactImg from '../../assets/2.jpg';
import Footer from "../../components/footer/Footer";
import ContactContainer from "../../components/contactcontainer/ContactContainer";

function Contact(){
    return(
        <>
        <Navbar/>
        <Hero 
            cName="hero-mid"
            heroImg={ContactImg}
            title="Contact"
            text=""
            buttonText=""
            url=""
            btnClass="hide"
            />
            <ContactContainer/>
            <Footer/>
        </>
    )
}
export default Contact;