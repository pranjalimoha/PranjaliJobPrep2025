import React from "react";
import pranjaliImg from "../Images/beautiful-pranjali.jpg";

export default function Resume1() {
  return (
    <div className="resume-page">
      <div className="resume-container">
        <div className="left-section">
          <img
            src={pranjaliImg}
            alt="Pranjali"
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
                <td>Pranjali Moharkar</td>
              </tr>
              <tr>
                <td><strong>Contact:</strong></td>
                <td>+1 646 535 4020</td>
              </tr>
              <tr>
                <td><strong>Email:</strong></td>
                <td>pranjali.m22@gmail.com</td>
              </tr>
              <tr>
                <td><strong>DOB:</strong></td>
                <td>June 22, 1994</td>
              </tr>
              <tr>
                <td><strong>Occupation:</strong></td>
                <td>Software Developer</td>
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
