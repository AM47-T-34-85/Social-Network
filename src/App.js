import './App.css';
import Header from "./components/header/Header.js";
import Navbar from "./components/navbar/Navbar.js";
import Profile from "./components/profile/Profile.js";

function App() {
  return (
    <div className="container">
      <Header />
      <Navbar />
      <Profile profile_name={"Alex"}/>
    </div>
  );
}

export default App;
