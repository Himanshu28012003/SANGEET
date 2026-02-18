import {   useNavigate } from "react-router"
import homeLogo from "/home.png"
import searchLogo from "/search.png"
import stacklogo from "/stack.png"
import leftarrow from "/right_arrow.png"
import pluslogo from "/plus.png"
import PlayListCArd from "./PlayListCArd"

const Sidebar = () => {
  const navigate = useNavigate()
  return (
    <div>
      <div>
        <div onClick={()=> navigate("/")}>
          <img src={homeLogo} alt="home"/>
          <p>Home</p>
        </div>
        <div onClick={()=> navigate("/search")}>
          <img src={searchLogo} alt="search"/>
          <p>Search</p>
        </div>
      </div>
      <div>
        <div>
          <div>
            <img src={stacklogo} alt="search"/>
            <p>Your Library</p>
          </div>
          <div>
            <img src={leftarrow} alt="search"/>
            <p>Playlists</p>
            <img src={pluslogo} alt="search"/>
          </div>
          <div onClick={()=> navigate("/playist")}>
            <PlayListCArd/>
          </div>
        </div>
      </div>
        
    </div>
  )
}

export default Sidebar