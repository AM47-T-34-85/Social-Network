import logo from "../../img/logo.jpg";
import './header.css';

function Header() {
    return(
        <div className="header">
            <img src={logo}/>
        </div>
    );
};

export default Header;