import React from "react";
import { BsThreeDots, BsDot } from "react-icons/bs";
import { FaRegCommentDots } from "react-icons/fa";
import { PiPaperPlaneTiltBold } from "react-icons/pi";
import { FaRegBookmark } from "react-icons/fa";
import { IoHappyOutline } from "react-icons/io5";

import { MdVerified } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa6";

const Post = () => {
  return (
    <div className=" ms-[5rem] shadow-lg rounded-md    mt-[2rem] w-[60%] mb-[5rem]  h-full flex flex-col ">
      <div className=" px-2 flex justify-between items-center w-full">
        <div className="flex items-center gap-3">
          <img
            className="w-[45px] h-[45px] rounded-full object-cover border"
            src="https://d16f573ilcot6q.cloudfront.net/wp-content/uploads/2024/10/BabarAzam.jpg"
            alt=""
          />
          <div className="flex flex-col ">
            <div className="flex items-center text-sm font-semibold">
              <span className="hover:underline flex text-[1.2rem] items-center gap-1 cursor-pointer">
                BabarAzam <MdVerified className="text-blue-500 " />
              </span>
              <BsDot className="text-gray-500 text-lg" />
              <span className="text-gray-500 font-normal text-sm">1 d</span>
            </div>
            <p className="text-gray-500 text-sm">Original audio</p>
          </div>
        </div>
        <div className="text-2xl text-gray-700 cursor-pointer hover:text-black">
          <BsThreeDots />
        </div>
      </div>
      <div>
        <img
          className="w-full h-[500px] mt-3 object-cover"
          src="https://static.independent.co.uk/2024/10/13/12/10-b509255bfddf4668992faf699a9ecefa.jpg"
          alt=""
        />
      </div>
      <div className="w-full  px-2 py-3">
        <div className="flex justify-between items-center text-2xl mb-2">
          <div className="flex gap-5">
            <FaRegHeart className="cursor-pointer text-3xl" />
            <FaRegCommentDots className="cursor-pointer text-3xl" />
            <PiPaperPlaneTiltBold className="cursor-pointer text-3xl" />
          </div>
          <FaRegBookmark className="cursor-pointer  text-3xl " />
        </div>

        <p className="text-[1.1rem] font-semibold mt-1">18,801 likes</p>

        <div className="mt-1 text-[1.1rem] ">
          <span className="font-semibold flex items-center gap-1">
            BabarAzam.official
            <MdVerified className="text-blue-500 text-sm" />
          </span>
          <p className="mt-1">
            “Success doesn’t come from what you do occasionally, it comes from
            what you do consistently.”
          </p>
        </div>

        <div className="text-gray-500 text-[1.1rem] cursor-pointer mt-2 hover:underline">
          View all 241 comments
        </div>

        <div className=" mt-2 pt-2 flex justify-between items-center">
          <input
            type="text"
            placeholder="Add a comment..."
            className="w-full text-[1.1rem] outline-none"
          />
          <span className="text-gray-400 text-lg cursor-pointer">
            <IoHappyOutline />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Post;
