import React from "react";
import saurabhImg from "../Images/Saurabh.jpg";

export default function Resume2() {
  return (
    <div className="resume-page">
      <div className="resume-container">
        <div className="left-section">
          <img
            src={saurabhImg}
            alt="Saurabh"
            className="profile-photo"
            style={{ width: 150, height: 150 }}
          />
        </div>

        <div className="right-section">
          <h1 className="name">Resume</h1>
          <table className="info-table">
            <tbody>
              <tr>
                <td><strong>Name:</strong></td>
                <td>Saurabh Bawankule</td>
              </tr>
              <tr>
                <td><strong>Contact:</strong></td>
                <td>+1 225 888 5293</td>
              </tr>
              <tr>
                <td><strong>Email:</strong></td>
                <td>saurabhabawankule@gmail.com</td>
              </tr>
              <tr>
                <td><strong>DOB:</strong></td>
                <td>May 02, 1992</td>
              </tr>
              <tr>
                <td><strong>Occupation:</strong></td>
                <td>Transportation Engineer</td>
              </tr>
              <tr>
                <td><strong>City:</strong></td>
                <td>Houston, TX</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
