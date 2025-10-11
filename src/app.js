import React from "react";
import ReactDOM from "react-dom/client";
import AppLayout from '../src/components/AppLayout';
import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import AboutComponent from "./components/AboutComponent";
let root = ReactDOM.createRoot(document.getElementById("root"));
const router = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />
    },
    {
        path:'/about',
        element : <AboutComponent />
    }
]);
root.render(<RouterProvider router={router} />);
