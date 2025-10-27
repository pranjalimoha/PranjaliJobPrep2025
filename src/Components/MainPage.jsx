import { Link } from "react-router-dom";

export default function MainPage() {
  return (
    <div>
      <h1>Choose Resume</h1>
      <ul>
        <li><Link to="/resume1">Resume 1</Link></li>
        <li><Link to="/resume2">Resume 2</Link></li>
      </ul>
    </div>
  );
}