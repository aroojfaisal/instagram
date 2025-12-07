import React, { useState } from "react";
import Cbdata from "./data/cbdata";
import Post from "./post";
// import Story from "./Story";

const Componentbar = () => {
  const [hideicon, setHideicon] = useState(true);

  return (
    <>
      <div className="min-h-screen overflow-hidden border-e border-gray-400 w-[80px] sm:w-[100px] md:w-[120px] lg:w-[250px]  flex flex-col items-center lg:items-start p-2">
        <img
          className="w-[70px] h-[70px] hidden sm:hidden md:block lg:block lg:w-[100px] lg:h-[100px] mb-2"
          src="https://brandlogos.net/wp-content/uploads/2022/05/instagram-2022-logo_brandlogos.net_kamyn-512x512.png"
        />

        <ul className="flex md:flex-col gap-6 flex-row md:relative fixed bottom-0 sm:ms-[40rem] ms-[32rem] md:ms-0 lg:ms-0 bg-white w-full justify-center md:border-t-0 border-t-1 border-gray-400 gap-2 w-full select-none">
          {Cbdata.map((items, index) => (
            <li
              key={items.id}
              className="flex items-center justify-center lg:justify-start gap-4 p-3 w-full  rounded-lg text-2xl  hover:bg-gray-100 hover:scale-99 cursor-pointer transition"
            >
              <span className="">{items.icon}</span>

              <span className="hidden lg:block text-sm font-semibold">
                {items.title}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-2">
        {/* <div>
          <Story />
        </div> */}
      </div>
    </>
  );
};

export default Componentbar;
