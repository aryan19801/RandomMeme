import React from "react";
import { Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Home from "./pages/Home";
import EditPage from "./pages/Edit";

const App = () => {
  return (
    <div className="App">
      <h1 className="head"> Meme Generator </h1>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        
          <Route path="/edit" element={<EditPage />} />
        
      </Routes>
    </div>
  );
};

export default App;
