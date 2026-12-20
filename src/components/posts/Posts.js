import './posts.css';
import Post from '../post/Post';

function Posts(props) {
    return (
        <div className="posts">
            <h2 className="add-post__title">My Posts</h2>

            <div className="profile__add-posts">

                <input type="text" className="add-post__input" placeholder="Enter Post" />
                <button className="add-post__btn">Add Post</button>
            </div>

            <div className="profile__posts">
                <Post post_text="Merry Christmas" profile_name={props.profile_name}/>
                <Post post_text="Alex" profile_name={props.profile_name}/>
                <Post post_text="How are you?" profile_name={props.profile_name}/>
                <Post post_text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." profile_name={props.profile_name}/>
            </div>
        </div>
    );
};

export default Posts;