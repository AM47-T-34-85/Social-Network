import logo from "../../img/logo.jpg";
import './profile.css';
import Posts from '../posts/Posts'

function Profile(props) {
    return (
        <div className="profile">
            <div className="profile__head">
                <img src={logo} />
                <h1 className="profile__name">{props.profile_name}</h1>
            </div>

            <Posts profile_name={props.profile_name}/>
        </div>
    );
};

export default Profile;