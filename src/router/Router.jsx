import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import LoginPage from "../pages/LoginPage";
import Layout from "../components/Layout";
import StoryDetlist from "../pages/StoryDetlist";



export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "login",
                element: <LoginPage />
            },
            {
                path:"storydetlist/:id",
                element:<StoryDetlist/>
            }

        ]
    },

])