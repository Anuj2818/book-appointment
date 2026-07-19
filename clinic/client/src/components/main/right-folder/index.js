import React, { useState } from "react";
import Dropdown1 from "./Dropdown1.js";
import "./rightFolder.css";

function RightFolder() {

  const textInput = React.useRef();

  
  const [inputs , setInputs] = useState({});

  const resetForm = () => (textInput.current.value = " ");
  const onChange = (e) =>{
    const name = e.target.name;
    const value = e.target.value;
    setInputs(values => ({...values , [name] : value}))    
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(inputs);
  }
  return (
    <div className="card2">
      <div className="grid-item grid-item-1">
        <p>Details</p>
        <input placeholder="Select Doctor" />
        <Dropdown1 />
        <input placeholder="Appointment Title" />
      </div>
      <div className="grid-item grid-item-2">
        <p>Appointment Details</p>
        <label>Ravi Patil&nbsp; &nbsp; &nbsp;&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;  </label>
        <label>PID-833214</label>
        <label>Walk-In Appointment&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</label>
        <i class="fa-solid fa-toggle-on"></i>
        <div className="appointment-details">
        <input placeholder="Time" />
        <input placeholder="Date" />
        <input placeholder="Select Appointment Type" />
        </div>
      </div>

      <form onSubmit={handleSubmit}
      className="grid-item grid-item-3">
        <div className="grid-item grid-item-4">
          <input placeholder="BP"
          type="number"
          ref={textInput}
          onChange={onChange}></input>
        </div>
        <div className="grid-item grid-item-5">
          <input placeholder="Temp"
          type="number" 
          name="TEMP"
          ref={textInput}

          onChange={onChange}></input>{" "}
        </div>
        <div className="grid-item grid-item-6">
          <input placeholder="Height"
          type="number" 
          name="HEIGHT"
          value={inputs.HEIGHT || ""}

          onChange={onChange}></input>
        </div>
        <div className="grid-item grid-item-7">
          <input placeholder="Weight"
          type="number" 
          name="WEIGHT"
          value={inputs.WEIGHT || ""}

          onChange={onChange}></input>
        </div>
        <div className="grid-item grid-item-8">
          <input placeholder="SPO2"
          type="number" 
          name="SPO2"
          value={inputs.SPO2 || ""}

          onChange={onChange}></input>
        </div>
        <div className="grid-item grid-item-9">
          <input placeholder="Pulse Rate"
          type="number" 
          name="RATE"
          value={inputs.RATE || ""}

          onChange={onChange}></input>
        </div>
        <div className="grid-item grid-item-10">
          <input placeholder="Reason"
          type="text" 
          name="REASON"
          value={inputs.REASON || ""}

          onChange={onChange}></input>
        </div>
        <div className="grid-item grid-item-11">
          <input placeholder="Note For Doctor"
          type="text" 
          name="NOTE"
          value={inputs.NOTE || ""}

          onChange={onChange}></input>
        </div>
        <div><button className="button3" type="submit" >Submit</button></div>
        <div><input type="button" value="Reset Form" onClick={() => resetForm()}/></div>
      </form>

      <div className="footer-right">
      
      </div>
    </div>
  );
}

export default RightFolder;
