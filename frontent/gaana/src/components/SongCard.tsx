import { faBookBookmark } from "@fortawesome/free-solid-svg-icons/faBookBookmark";
import { faPlay } from "@fortawesome/free-solid-svg-icons/faPlay";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface SongCardProps{
    image:string;
    name:string;
    description:string;
    id:string;
    
}
const SongCard = (props:SongCardProps) => {

  return (
    <div>
        <div>
        <img src={props.image} alt={props.name} />
        <div>
            <button><FontAwesomeIcon icon={faPlay} /></button>
            <button><FontAwesomeIcon icon={faBookBookmark} /></button>
        </div>
        </div>
        <p>{props.name}</p>
        <p>{props.description.substring(0, 20)}...</p>

    </div>
  )
}

export default SongCard