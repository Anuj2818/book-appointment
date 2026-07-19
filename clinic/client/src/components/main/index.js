import React from "react";
import Header from "../common/header";
import Sidebar from "../common/sidebar";
import LeftFold from "../main/left-folder/index";
import RightFold from "../main/right-folder/index";
import "./main.css"

function index() {
  return (
    <div className="main-container">
      <Header />
      <div className="main-body">
        <div className="main-sidebar">
          <Sidebar />
        </div>
        <div className="main-leftFold">
          <LeftFold />
        </div>
        <div className="main-rightFold">
          <RightFold />
        </div>
      </div>
    </div>
  );
}

export default index;
