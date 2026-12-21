import { useNavigate } from "react-router-dom";
import notFoundImg from "../assets/not-found-page.webp";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="page empty-page">
      <h1 className="empty-404">404</h1>
      <h2>Oops! Page Not Found</h2>
      <p className="text-muted">Sorry, the page you are looking for doesn't exist or was moved.</p>
      <img
        src={notFoundImg}
        alt="Doctor not found"
        className="empty-img"
      />
      <div className="empty-buttons">
        <button type="button" className="btn-primary" onClick={() => navigate("/")}>Go to Home</button>
        <button type="button" className="btn-secondary" onClick={() => navigate("/in-person")}>
          Find Doctors
        </button>
      </div>
    </div>
  );
}

export default NotFound;