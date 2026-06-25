import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { toggleMenu } from "../utils/navSlice";
import { useEffect, useState } from "react";
import {YOUTUBE_SEARCH_API} from "../utils/contants";
const Header = () =>{
    const [searchQuery, setSearchQuery] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    // const [showSuggestion, setShowSuggestion] = useState(true)
    // console.log(searchQuery);
    console.log(suggestions);

    const dispatch = useDispatch();
    const toggleMenuHandler = () =>{
        dispatch(toggleMenu());
    }

    useEffect(() =>{
      const timer =  setTimeout(() => getSearchSuggestion(),200);
        return() =>{
            clearTimeout(timer);
        };
        
    },[searchQuery]);
    
    const getSearchSuggestion = async () =>{
        try{
            const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
            const json = await data.json();
            // console.log(json[1]);
            setSuggestions(json[1]);
        }
        catch(error){
            console.error("Errror",error);
        }
    }

    return(
        <div className="grid grid-flow-col items-center p-2 shadow-lg"> 
        
        <div className="flex col-span-1 items-center gap-2">
        <Link to="/" > 
        <img alt="menuList" 
            src="https://upload.wikimedia.org/wikipedia/commons/4/40/Hamburger_Menu.png" 
            className="h-8 cursor-pointer"
            onClick={() => toggleMenuHandler()} /> 
        </Link>
        <Link to="/" >
         <img alt="menuList"
          src="https://thumbs.dreamstime.com/b/youtube-text-logo-icon-shadow-isolated-white-background-youtube-text-logo-icon-127918981.jpg"
        className="h-8" /> </Link>
        </div>
        <div>
        <div className="items-center col-span-10">
            <input
             type="text"
              placeholder="Search" 
              className="w-[37rem]  border border-gray-400 rounded-l-full px-2 py-1 focus:outline-none shadow-lg" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              />
            <button className=" px-4 py-1 hover:bg-gray-300 rounded-r-full border-[1px]"> search </button>
        </div >
        <div className="absolute bg-white w-[37rem] py-2 px-2 shadow-md mt-2 rounded">
            <ul>
                {
                    suggestions.map((s) =>(
                     <li key={s} className="py-2 px-3 shadow-sm hover:bg-gray-200"> 🔍 {s} </li>
                    ))
                }
            </ul>
        </div>
        </div>

        <div className="col-span-1">
            <img alt="user"
             src="https://img.freepik.com/premium-photo/round-user-icon-isolated-white-background-black-white-3d-rendering_63135-3893.jpg?semt=ais_hybrid&w=740&q=80"
            className="h-8 " />
        </div>

        </div>
    );
};

export default Header;