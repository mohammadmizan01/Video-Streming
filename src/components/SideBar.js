import { useSelector } from "react-redux";

const SideBar = () => {

    const isMenuOpen = useSelector(store => store.nav.isMenuOpen);
    if(!isMenuOpen) return null;

    return (
    <div className=" col-span-2 p-5 shadow-lg w-48">
        <ul>
            <li> Home </li>
            <li> Shorts </li>
            <li> Videos </li>
            <li> Live </li>
        </ul>
        <h1 className="font-bold">Subscription</h1>
        <ul>
            <li> Music</li>
            <li> sport </li>
            <li> Movie </li>
            <li> Game </li>
        </ul>
        <h1 className="font-bold py-5">watch Later</h1>
        <ul>
            <li> Music</li>
            <li> sport </li>
            <li> Movie </li>
            <li> Game </li>
        </ul>
    </div>
    );
};


export default SideBar;