import mountain1 from "../../assets/orchha.png";
import mountain2 from "../../assets/orchha2.jpeg";
import mountain3 from "../../assets/ram ghat.jpg";
import mountain4 from "../../assets/ramghat.jpg";
import DestinationData from "../destinationdata/DestinationData";
import "./Destination.css"

const Destination = () => {
    return(
        <div className="destination">
            <h1>Popular Detinations</h1>
            <p>tours give you the opportunity to see a lot,within a time frome</p>

            <DestinationData
            className="first-des"
            heading="Jhansi"
            text="The historic town of Orchha, nestled on the banks of river Betwa, was founded in the 16th century by the Bundela Rajput Chief, Rudra Pratap. Here, the river Betwa splits into seven channels, also called the Satdhara. Legend goes that this is in honour of the seven erstwhile Chiefs of Orchha."
            img1={mountain1}
            img2={mountain2}/>

            <DestinationData
            className="first-des-reverse"
            heading="Chitrakoot"
            text="Ram Ghat is a place with much activity and a seething crowd as it is one of the main Ghats of Chitrakoot. One can see the signs of it early morning onwards. Also adding to the view are the colourful boats lining near the steps leading into the river. One should not miss the evening Aarti on the Ram Ghat."
            img1={mountain3}
            img2={mountain4}/>


        </div>
    );
}
export default Destination;