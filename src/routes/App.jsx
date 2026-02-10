import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import Sidebar from "../Components/Sidebar";
import Createpost from "../Components/Createpost";
import PostList from "../Components/PostList";
import { Outlet } from "react-router-dom";
import { useState } from "react";
import PostlistProvider from "../Store/Post_List_store";

function App() {
  const [selectedtab, setselectedtab] = useState("Home");
  return (
    <PostlistProvider>
      <div className="app-container">
        <Sidebar
          selectedtab={selectedtab}
          setselectedtab={setselectedtab}
        ></Sidebar>
        <div className="content">
          <Header></Header>
          <Outlet></Outlet>
          <Footer></Footer>
        </div>
      </div>
    </PostlistProvider>
  );
}

export default App;
