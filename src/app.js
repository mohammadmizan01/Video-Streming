import Header from "./components/Header";
import Body from "./components/Body";
import MainContainer from "./components/MainContainer";
import WatchPage from "./components/WatchPage";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./utils/store";

 
const AppLayout = () => (
    <>
        <Header />
        {/* <Outlet /> */}
        <Body />
    </>
);



export const appRoutes = createBrowserRouter([
    {
        path:"/",
        element:<AppLayout />,
        children:[
            // {path: "/", element:<Body />},
            {index:true, element:<MainContainer />},
            {path: "watch", element:<WatchPage />},
        ],
    },
]);

const App = () =>{

    return(
        <Provider store={store}>
            <RouterProvider router={appRoutes} />
        </Provider>
    );
}

export default App;


