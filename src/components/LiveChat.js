import { useEffect, useState } from "react";
import ChatMessage from "./ChatMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../utils/chatSlice";
import { generateRandomName } from "../utils/helper";


const LiveChat = () =>{
    const [liveMessage,setLiveMessage] = useState("");
    const dispatch = useDispatch();
    const chatMessages = useSelector((store) => store.chat.messages);

    useEffect(()=>{
     const intervalId = setInterval(() =>{
        // Api Polling
        console.log("Api Polling");

        dispatch(
            addMessage({
            name: generateRandomName(),
            message:"how are you 🚀",
        })
    );
    },2000);
        return () => clearInterval(intervalId);
    },[dispatch]);

    return(
        <div className="flex flex-col">
        <div className="w-96 h-[600px] ml-2 p-2 border border-black bg-slate-100 rounded-lg shadow-lg overflow-y-scroll flex flex-col-reverse">
        {
            chatMessages.map((c,i) => (
                <ChatMessage key ={i} name= {c?.name} message = {c?.message} />
            ))
           }
           </div>
           
            <form className="flex px-1 py-2 my-2 border border-black rounded-lg shadow-lg"
            onSubmit={(e) => {
                e.preventDefault();
                dispatch(addMessage({
                    name:"Mohammad Mizan",
                    message: liveMessage,
                })
            );
            setLiveMessage("");
            }}
            >
            <input
                 type="text"
                 className="w-80 h-8  border border-black rounded-lg"
                value={liveMessage} 
                onChange={(e) => setLiveMessage(e.target.value)}
                />
                <button className="px-2 mx-2 bg-green-50 item-center text-black  "> chat </button>
            </form>
           </div>
    );
};


export default LiveChat;









// Web Sockets => two way connection => send data in real time
// API Polling => one way connection => send data in interval

// code easiest part of the development
// first understand what to build


// if you not manipulate Dom, Data lovely way your page will stuck