import './post.css';

function Post(props) {
    return (
        <div className="profile__post">
            <div className="author__post">
                <img src={require("../../img/logo.jpg")} className="author__img" />
                <h3 className="author__name">{props.profile_name}</h3>
            </div>

            <p className="description__text">{props.post_text}</p>
        </div>
    );
};

export default Post;