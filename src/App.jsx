import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import About from "./Component/About/About/About";
import Portfolio from "./Component/About/Portfolio/Portfolio";
import Contact from "./Component/About/Contact/Contact";
import Footer from "./Component/About/Footer/Footer";
import Navbar from "./Component/Navbar/Navbar";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Component/Layout/Layout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <About /> },
      { path: "portfolio", element: <Portfolio /> },
      { path: "contact", element: <Contact /> },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
      {/* <About/>     */}
      {/* <Portfolio/> */}
      {/* <Contact/> */}

      {/* <Footer/> */}
      {/* <Navbar/> */}
    </>
  );
}

export default App;