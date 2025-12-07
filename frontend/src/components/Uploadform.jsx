import React from "react";

const Uploadform = () => {
  return (
    <>
      <div className="bg-black/80 min-h-screen fixed top-0 left-0 flex justify-center items-center w-full z-50 px-4">
        <div className="bg-white flex flex-col rounded-xl w-[90%] sm:w-[80%] md:w-[70%] lg:w-[40%] xl:w-[30%] mx-auto py-8 sm:py-10 text-center text-lg sm:text-xl font-semibold shadow-2xl">
          <h3 className="mb-4 text-2xl sm:text-3xl">Create a new post</h3>
          <hr className="border-gray-300 mb-6" />
          <img
            className="mx-auto w-48 sm:w-60 md:w-72 rounded-lg"
            src="https://i.etsystatic.com/34485599/r/il/dee909/5140040715/il_340x270.5140040715_7bjs.jpg"
            alt="Upload preview"
          />
          <h2 className="mt-6  lg:text-2xl sm:text-lg md:text-2xl text-gray-700">
            Drag photos and videos here
          </h2>
          <input type="text" />
          <button className="bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer text-sm sm:text-base md:text-lg w-[200px] sm:w-[220px] md:w-[250px] mx-auto mt-6 rounded-md px-3 py-2 text-white">
            Select from computer
          </button>
        </div>
      </div>
    </>
  );
};

export default Uploadform;
