import { useNavigate } from "react-router-dom";
import "../css/home.modules.css";
const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="home-container">
      <button
        className="home-button home-create"
        onClick={() => navigate("create-invoice")}
      >
        Create Invoice
      </button>
      <button
        className="home-button home-view"
        onClick={() => navigate("view-invoices")}
      >
        View Invoice
      </button>
    </div>
  );
};

export default Home;
