import { createContext, useEffect, useReducer, useState } from "react";
import { useLoaderData } from "react-router-dom";

export const Postlist = createContext({
  postlist: [],
  addpost: () => {},
  deletepost: () => {},
});

const postlistReducer = (currePostlist, action) => {
  let newPostList = currePostlist;
  if (action.type === "DELETE_POST") {
    newPostList = currePostlist.filter(
      (post) => post.id !== action.payload.postId
    );
  } else if (action.type === "ADD_Initial_POSTS") {
    newPostList = action.payload.posts;
  } else if (action.type === "ADD_POST") {
    newPostList = [action.payload, ...currePostlist];
  }
  return newPostList;
};

const PostlistProvider = ({ children }) => {
  const [postlist, dispatchPostlist] = useReducer(postlistReducer, []);
  
  const addpost = (post) => {
    dispatchPostlist({
      type: "ADD_POST",
      payload: post,
    });
  };

  const addInitialpost = (posts) => {
    dispatchPostlist({
      type: "ADD_Initial_POSTS",
      payload: {
        posts,
      },
    });
  };

  const deletepost = (postId) => {
    dispatchPostlist({
      type: "DELETE_POST",
      payload: {
        postId,
      },
    });
  };


  return (
    <Postlist.Provider
      value={{
        postlist: postlist,
        addpost: addpost,
        deletepost: deletepost,
      }}
    >
      {children}
    </Postlist.Provider>
  );
};

export default PostlistProvider;
