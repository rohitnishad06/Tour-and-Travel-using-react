import Hero from "../../components/hero/Hero";
import Navbar from "../../components/navbar/Navbar";
import ServiceImg from '../../assets/night.jpg';
import Footer from "../../components/footer/Footer";
import Trip from "../../components/trip/Trip";

function Service(){
    return(
        <>
        <Navbar/>
        <Hero
            cName="hero-mid"
            heroImg={ServiceImg}
            title="Destination"
            text=""
            buttonText=""
            url=""
            btnClass="hide"
            />
            <Trip/>
            <Footer/>
        </>
    )
}
export default Service;