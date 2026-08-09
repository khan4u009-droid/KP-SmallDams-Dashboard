import "./Header.css";
import kpLogo from "../assets/kplogo.png";

function Header() {
  const today = new Date().toLocaleDateString("en-GB");

  return (
    <header className="header">
      <div className="header-left">
        <img src={kpLogo} alt="KP Logo" className="logo" />
      </div>

      <div className="header-center">
        <h2>Government of Khyber Pakhtunkhwa</h2>
        <h1>Directorate of Small Dams</h1>
        <p>Irrigation Department</p>
      </div>

      <div className="header-right">
        <span className="date">📅 {today}</span>
      </div>
    </header>
  );
}

export default Header;