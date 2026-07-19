import React from "react";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from 'react-bootstrap/DropdownButton';
import "./rightFolder.css"

import 'bootstrap/dist/css/bootstrap.min.css';

function Dropdown1() {
  return (
    <div className="anuj">
      <DropdownButton className="dropdown-basic-button" title="Select Appointment Channel">
      <Dropdown.Item href="#/action-1">Walk In</Dropdown.Item>
      <Dropdown.Item href="#/action-2">By App</Dropdown.Item>
      <Dropdown.Item href="#/action-3">By Phone Call</Dropdown.Item>
      <Dropdown.Item href="#/action-4">By Email</Dropdown.Item>

    </DropdownButton>
    </div>
  );
}

export default Dropdown1;
