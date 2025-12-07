import React, { useState } from "react";

import { BsSend } from "react-icons/bs";
import { RiArrowDropDownLine } from "react-icons/ri";
import { FaRegEdit } from "react-icons/fa";
import { PiDotsThreeCircleLight } from "react-icons/pi";
import { TbPhotoSquareRounded } from "react-icons/tb";
import { LuSticker } from "react-icons/lu";
import { SlEmotsmile } from "react-icons/sl";
import { IoMdMic } from "react-icons/io";

const Chatkhana = () => {
  const [showMessage, setShowMessage] = useState(false);

  return (
    /*SIDE BAR */
    <div className="h-screen w-full grid grid-cols-1 md:grid-cols-7 overflow-hidden">
      <div className="border-r border-gray-300 p-5 col-span-2 flex flex-col max-md:hidden">
        <div className="flex justify-between w-full gap-3">
          <div className="flex gap-1">
            <h2 className="text-2xl ms-2 font-bold">UserName56</h2>
            <RiArrowDropDownLine className="text-4xl cursor-pointer" />
          </div>
          <FaRegEdit className="text-3xl cursor-pointer" />
        </div>

        <input
          className="w-full p-4 text-lg rounded-[30px] border border-gray-300 my-5"
          placeholder="Search"
        />

        <div className="flex justify-between">
          <h3 className="text-lg font-bold">Messages</h3>
          <h4 className="text-gray-500 cursor-pointer font-semibold text-[1.1rem]">
            Requests
          </h4>
        </div>

        <div className="flex flex-col gap-3 mt-3">
          <div
            className="hover:bg-gray-100 rounded-xl p-2 cursor-pointer"
            onClick={() => setShowMessage(true)}
          >
            <div className="flex items-center gap-4">
              <img
                className="w-16 h-16 rounded-full"
                src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
              />
              <div className="flex flex-col">
                <h3 className="text-lg font-semibold">Username</h3>
                <p className="text-gray-500 text-sm">
                  You: assalam o alaikum • 2d
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MESSAGE SECTION It includes model 1 and model 2  */}

      <div className="col-span-5 flex flex-col bg-white">
        {!showMessage ? (
          // MODEL 1 and it should be visible only when showMessage is false
          <div className="flex items-center justify-center h-full px-4 text-center">
            <div className="flex flex-col gap-4 items-center max-w-sm mx-auto">
              <BsSend className="text-7xl md:text-8xl" />
              <h1 className="text-2xl font-semibold">Your messages</h1>
              <p className="text-gray-600 text-sm md:text-base">
                Send messages to a friend or group.
              </p>
              <button className="px-6 py-2 bg-blue-500 text-white cursor-pointer rounded-xl hover:bg-blue-600">
                Send message
              </button>
            </div>
          </div>
        ) : (
          // Model 2 and it should be visible onlyy when showmessage is true
          <>
            <div className="flex items-center justify-between px-4 md:px-9 py-4 border-b border-gray-300">
              <div className="flex items-center gap-3">
                <img
                  src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                  className="w-14 h-14 md:w-16 md:h-16 rounded-full"
                />
                <div>
                  <h2 className="font-semibold cursor-pointer text-lg md:text-xl">
                    Name
                  </h2>
                  <p className="text-gray-500 text-sm md:text-base">Username</p>
                </div>
              </div>

              <PiDotsThreeCircleLight className="text-4xl cursor-pointer" />
            </div>

            <div className="flex-1 flex flex-col justify-center items-center text-center px-4">
              <img
                src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
                className="w-24 h-24 md:w-28 md:h-28 rounded-full mb-4"
              />

              <h1 className="text-2xl font-semibold">Username</h1>
              <p className="text-gray-500">Name</p>

              <button className="mt-4 px-6 py-2 bg-gray-200 cursor-pointer rounded-xl hover:bg-gray-300 font-semibold">
                View Profile
              </button>
            </div>

            <div className="w-[95%] mx-auto mb-4 p-2 cursor-pointer flex items-center gap-4 bg-gray-50 border border-gray-300 rounded-full">
              <SlEmotsmile className="text-2xl" />

              <input
                type="text"
                placeholder="Message..."
                className="flex-1 bg-transparent text-lg outline-none px-2"
              />

              <div className="flex items-center text-2xl gap-4">
                <IoMdMic className="cursor-pointer" />
                <TbPhotoSquareRounded className="cursor-pointer" />
                <LuSticker className="cursor-pointer" />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Chatkhana;
