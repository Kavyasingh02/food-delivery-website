import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { GiNoodles } from "react-icons/gi";
import { MdOutlineFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { FaHamburger } from "react-icons/fa";

const Categories = [
  {
    id: 1,
    name: "All",
    image: <TiThSmallOutline className="w-[60px] h-[60px] text-green-600" />,
  },
  {
    id: 2,
    name: "Breakfast",
    image: <MdOutlineFreeBreakfast className="w-[60px] h-[60px] text-green-600" />,
  },
  {
    id: 3,
    name: "Soups",
    image: <LuSoup  className="w-[60px] h-[60px] text-green-600"/>,
  },
  {
    id: 4,
    name: "Noodles",
    image: <GiNoodles className="w-[60px] h-[60px] text-green-600" />,
  },
  {
    id: 5,
    name: "Meals",
    image: <MdOutlineFoodBank  className="w-[60px] h-[60px] text-green-600" />,
  },
  {
    id: 6,
    name: "Pizza",
    image: <GiFullPizza  className="w-[60px] h-[60px] text-green-600"/>,
  },
  {
    id: 7,
    name: "Burger",
    image: <FaHamburger  className="w-[60px] h-[60px] text-green-600"/>,
  },
];

export default Categories;