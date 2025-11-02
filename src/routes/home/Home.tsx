import Hero from "../../components/hero/Hero";
import Navbar from "../../components/navbar/Navbar";
import HomeImg from '../../assets/Raneh Falls Panna.png';
import Destination from "../../components/destination/Destination";
import Trip from "../../components/trip/Trip";
import Footer from "../../components/footer/Footer";

function Home(){
    return(
        <>
        <Navbar/>
        <Hero
            cName="hero"
            heroImg={HomeImg}
            title="Your Journey Your Story"
            text="Choose Your Favourite Destination"
            buttonText="travel plan"
            url="/"
            btnClass="show"
            />
            <Destination/>
            <Trip/>
            <Footer/>
        </>
    )
}
export default Home;