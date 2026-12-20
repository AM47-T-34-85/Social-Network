import logo from "../../img/logo.jpg";
import './profile.css';

function Profile() {
    return (
        <div className="profile">
            <div className="profile__head">
                <img src={logo} />
                <h1 className="profile__name">Pear</h1>
            </div>

            <div className="profile__add-posts">
                <h2 className="add-post__title">My Posts</h2>
                <input type="text" className="add-post__input" placeholder="Enter Post" />
                <button className="add-post__btn">Add Post</button>
            </div>

            <div className="profile__posts">
                <div className="profile__post">
                    <div className="author__post">
                        <img src={logo} className="author__img" />
                        <h3 className="author__name">Pear</h3>
                    </div>

                    <p className="description__text">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                </div>

                <div className="profile__post">
                    <div className="author__post">
                        <img src={logo} className="author__img" />
                        <h3 className="author__name">Pear</h3>
                    </div>

                    <p className="description__text">How are you?</p>
                </div>

                <div className="profile__post">
                    <div className="author__post">
                        <img src={logo} className="author__img" />
                        <h3 className="author__name">Pear</h3>
                    </div>

                    <p className="description__text">Merry Christmas</p>
                </div>

                <div className="profile__post">
                    <div className="author__post">
                        <img src={logo} className="author__img" />
                        <h3 className="author__name">Pear</h3>
                    </div>

                    <p className="description__text">Hello</p>
                </div>
            </div>
        </div>
    );
};

export default Profile;