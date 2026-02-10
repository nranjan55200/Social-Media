import { useContext, useEffect, useState } from "react";
import Post from "./Post";
import { Postlist as PostlistData } from "../Store/Post_List_store";
import Welcomemsg from "./Welcomemsg";
import Loadingspinner from "./Loadingspinner";
import { useLoaderData } from "react-router-dom";

const PostList = () => {
  const postlist=useLoaderData();
  
  return (
    <>
      {postlist.length === 0 && <Welcomemsg />}
      {postlist.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </>
  );
};


export const postloader = () =>{
  return fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((data) => {
        return data.posts
      });
}
export default PostList;
