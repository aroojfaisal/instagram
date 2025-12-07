import React from "react";
import Componentbar from "../components/componentbar";
import Post from "../components/post";
import Uploadform from "../components/Uploadform";
import Chatkhana from "./Chatkhana";

const Home = () => {
  return (
    <>
      <Chatkhana />
      {/* <Uploadform /> */}
      <div className="grid grid-cols-6 gap-4">
        <div className=" sm:hidden md:block lg:block col-span-1">
          <Componentbar />
        </div>
        <div className="col-span-4  sm:col-span-5 md:col-span-4 lg:col-span-4">
          <Post />
        </div>
        <div className="col-span-1 sm:hidden md:block lg:block"></div>
      </div>
    </>
  );
};

export default Home;
