import { useNavigate } from 'react-router-dom';


interface AlbumCardProps {
    image: string;
    name: string;
    description: string;
    id: string;
}
const AlbumCard = (props: AlbumCardProps) => {
    const navigate=useNavigate();
  return (
    <div onClick={()=>navigate(`/album/`+props.id)} className='album-card'>
      <img src={props.image} alt={props.name} />
      <h3>{props.name}</h3>
      <p>{props.description}</p>
    </div>
  )
}

export default AlbumCard