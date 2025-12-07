import {
  IoHomeSharp,
  IoSearch,
  IoHeartOutline,
  IoAddOutline,
  IoMenuOutline,
} from "react-icons/io5";

import { RiCompass3Line } from "react-icons/ri";
import { TbBrandYoutube } from "react-icons/tb";
import { FiSend } from "react-icons/fi";

import { IoNotificationsOutline } from "react-icons/io5";
import { FaRegPlusSquare } from "react-icons/fa";

const Cbdata = [
  {
    id: 1,
    title: "Home",
    icon: <IoHomeSharp />,
  },
  {
    id: 2,
    title: "Search",
    icon: <IoSearch />,
  },
  {
    id: 3,
    title: "Explore",
    icon: <RiCompass3Line />,
  },
  {
    id: 4,
    title: "Reels",
    icon: <TbBrandYoutube />,
  },
  {
    id: 5,
    title: "Messages",
    icon: <FiSend />,
  },
  {
    id: 6,
    title: "Notifications",
    icon: <IoNotificationsOutline />,
  },
  {
    id: 7,
    title: "Create",
    icon: <FaRegPlusSquare />,
  },

  {
    id: 9,
    title: "More",
    icon: <IoMenuOutline />,
  },
];

export default Cbdata;
