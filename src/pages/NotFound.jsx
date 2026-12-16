import { useNavigate } from "react-router-dom";
import "./NotFound.css";
import notFoundImg from "../assets/not-found-page.webp";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="notfound-page">
      <h1 className="notfound-404">404</h1>
      <h2>Oops! Page Not Found</h2>
      <p>Sorry, the page you are looking for doesn't exist or was moved.</p>
      <img
       src={notFoundImg}
        alt="Doctor not found"
        className="notfound-img"
      />
      <div className="notfound-buttons">
        <button onClick={() => navigate("/")}>Go to Home</button>
       <button className="outline" onClick={() => navigate("/in-person")}>
         Find Doctors
       </button>
      </div>
    </div>
  );
}

export default NotFound;