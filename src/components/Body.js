import { Outlet } from "react-router-dom";
import SideBar from "./SideBar";

const Body = () =>{
    return (
        <div className="flex py-5 border-2"> 
            <SideBar />
            <Outlet />
        </div>
    );
}

export default Body;