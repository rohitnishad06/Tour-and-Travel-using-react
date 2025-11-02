import TripData from "../tripdata/TripData";
import trip1 from "../../assets/pandav falls.jpg";
import trip2 from "../../assets/Shabari-waterfall.webp";
import trip3 from "../../assets/datia-palace-.jpg";
import "./Trip.css"

function Trip()
{
    return(
        <div className="trip">
             <h1>Recommend Detinations</h1>
             <p>tours give you the opportunity to see a lot,within a time frome</p>
             <div className="tripcard">

                <TripData
                image={trip1}
                heading="Pandav Falls"
                text="Pandav Falls is a perennial fall fed by a tributary of the river Ken in Madhya Pradesh. The falls cascades down from a height of about 30 meters into a heart shaped pool. Surrounded by lush green forests, the falls is spectacular and accessed even during peak monsoon season."/>


                <TripData
                image={trip2}
                heading="Shabri Waterfall"
                text="It is situated amidst the serene and tranquil surroundings of the Vindhya mountain range and is a popular tourist destination for those who seek to explore the beauty of nature. The waterfall is named after Shabri, a character from the Indian epic Ramayana, who is believed to have lived in the nearby forests."/>


                <TripData
                image={trip3}
                heading="Datia Palace"
                text="It is situated on an isolated rock on the western side of the city Datia. It represents Mughal architecture along with Rajput architecture. It is the biggest and most famous of all the 52 palaces build by Raja Bir Singh Deo, and it can be seen easily from a long distance."/>


             </div>
        </div>
    );
}
export default Trip;