import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Addblog from "./components/Addblog";
import Showblog from "./components/Showblog";
import Editblog from "./components/Editblog";
import Navbar from "./components/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<Addblog />} />
          <Route path="/edit/:id" element={<Editblog />} />
          <Route path="/:id" element={<Showblog />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
