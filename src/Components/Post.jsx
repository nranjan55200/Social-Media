import { useContext } from "react";
import { MdDeleteForever } from "react-icons/md";
import { Postlist } from "../Store/Post_List_store";

const Post = ({ post }) => {
  const{deletepost} = useContext(Postlist);

  return (
    <div className="card post-card" style={{ width: "30rem" }}>
      <div className="card-body">
        <h5 className="card-title">
          {post.title}
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" onClick={() =>deletepost(post.id)}>
            <MdDeleteForever />
          </span>
        </h5>
        <p className="card-text">{post.body}</p>
        {post.tags.map((tag) => (
          <span key={tag} className="badge rounded-pill text-bg-primary hastags">
            {tag}
          </span>
        ))}
        <div className="alert alert-success reactions" role="alert">
          This post has been reacted by {JSON.stringify(post.reactions)} people
        </div>
      </div>
    </div>
  );
};

export default Post;
