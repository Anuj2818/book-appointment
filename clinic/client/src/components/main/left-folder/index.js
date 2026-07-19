import React from "react";
import "./leftFolder.css";

function LeftFolder() {
  const data = [
    {
      name: "akshay jadhav",
      contact: 12345678,
    },
    {
      name: "akshay jadhav",
      contact: 12345678,
    },
    {
      name: "akshay jadhav",
      contact: 12345678,
    },
    {
      name: "akshay jadhav",
      contact: 12345678,
    },
    {
      name: "akshay jadhav",
      contact: 12345678,
    },
  ];
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-search">
          <div className="icon-search">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input placeholder="Search by Name" />
          </div>
        </div>
        <div className="view-profile">
          <button className="button1">View Profile</button>
        </div>
      </div>
      <div className="App">
        <div className="scrollit">
          <table>
            <tr>
              <th>Full Name</th>
              <th>Contact Number</th>
            </tr>
            {data.map((val, key) => {
              return (
                <tr key={key}>
                  <td>{val.name}</td>
                  <td>{val.contact}</td>
                </tr>
              );
            })}
          </table>
        </div>

      </div>
      <div className="profile-details">
            <span>Profile Details</span>
            <div className="details">
              <div className="avatar">
              <i class="fa-solid fa-user-ninja"></i>                
              <p>Ravi patil</p>
              </div>
              <div className="personal">
                <p>Location : NA</p>
                <p>Contact: 1234567</p>
                <p>Email : NA</p>
              </div>
            </div>
      </div>
    </div>
  );
}

export default LeftFolder;
