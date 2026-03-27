import { createBrowserRouter } from "react-router-dom";
import Home from './pages/Home';
import Address from './pages/Adress';
import Personal from './pages/Personal';
import Finish from './pages/Finish';

const router = createBrowserRouter([

    {
        path: "/", 
        element: <Home /> 
    },
    {
        path: "/personal", 
        element: <Personal /> 
    },
    {
        path: "/address", 
        element: <Address/> 
    },
    {
        path: "/finish", 
        element: <Finish/> 
    }
])

export default router