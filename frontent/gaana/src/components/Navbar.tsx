import { useNavigate } from "react-router-dom";
import rightarrow from "/right_arrow.png";
import leftarrow from "/left_arrow.png";
const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div>
        <div>
          <div onClick={() => navigate(+1)}>
            <img src={rightarrow} alt="search" />
          </div>
          <div onClick={() => navigate(-1)}>
            <img src={leftarrow} alt="search" />
          </div>
          <div>explore Premium</div>
          <div>Install App</div>
          <div>Logout</div>
        </div>
      </div>
      <div>
        <p>All</p>
        <p>Music</p>
        <p>Podcasts</p>
      </div>
    </div>
  );
};

export default Navbar;
