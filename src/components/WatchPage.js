import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { closeMenu, toggleMenu } from "../utils/navSlice";
import { useSearchParams } from "react-router-dom";
import CommentContainer from "./CommentContainer";
import LiveChat from "./LiveChat";


const WatchPage = () =>{
    const [searchParams] = useSearchParams();
    console.log(searchParams.get("v"));


    const dispatch = useDispatch();
    useEffect(() =>{
        dispatch(closeMenu());
        return () => dispatch(toggleMenu());
    },[])

    return(
        <div>
        <div className="flex flex-row ml-2"> 
           <iframe
            width="1100"
             height="600"
             src={"https://www.youtube.com/embed/" + searchParams.get("v")}
              title="YouTube video player" 
               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>

              <LiveChat />
        </div>
        <div>
            <CommentContainer/>
        </div>
        </div>
    );
}

export default WatchPage;





// Debouncing -> delay until they pause -> skip some key store in given time interval-> if i write slowlyit make api calls in every key press, -> in fast Debouncing difference btw two key store very low skip
// if we decrease some api call we can save more much money

// HigherOrderFunction

// callApi
// build like watchPage Youtube
// record during building timier of 2hr

// Xml -> how to use XML instead of json