import "./Card.css";
import { MapPin, Mail, User, Mars, Venus } from "lucide-react"
import boy from "./boy.png";
import girl from "./girl.png";


function Card({ name, email, city, avtar }) {
  return (

    <div className="student-card">
      <h2 className="student-name"><User className="icon" /> {name}</h2>
      <p className="student-info"> <Mail className="icon" /> {email}</p>
      <p className="student-info"><MapPin className="icon" /> {city}</p>
      <img className="student-gender"
        src={avtar} />
    </div>
  )
}

export default Card;