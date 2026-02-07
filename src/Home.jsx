import "./Home.css";
import {LISTING_ITEMS} from "./configs/Items.js"
import Card from "./components/StudentCard/Card.jsx";
import { APP_NAME, APP_DESCRIPTION, BG_COLOR, PRIMARY_COLOR, SECONDARY_COLOR } from "./configs/app.js";

function Home() {
  return (
    <div style={{backgroundColor: BG_COLOR}}>
      <h1 className="app-name" style={{ color: PRIMARY_COLOR}}>{APP_NAME}</h1>
      {APP_DESCRIPTION  ? (
        <p className="app-description" style={{ color: SECONDARY_COLOR }}>{APP_DESCRIPTION}</p>
        ) : ""}

      <div className="student-container">
      {LISTING_ITEMS.map((student)=>{

        const{name, email, city, gender,avtar } = student;
        return( 
       <Card
        name={name} 
        email={email}
        city= {city}
        gender= {gender}
        avtar={avtar}
        key={email}
        />
        );
      })}
      </div>
    </div>
  )
}

export default Home;