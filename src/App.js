import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainPage from "./Components/MainPage.jsx";
import Resume1 from "./Components/Resume1.jsx";
import Resume2 from "./Components/Resume2.jsx";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<MainPage />} />
//         <Route path="/resume1" element={<Resume1 />} />
//         <Route path="/resume2" element={<Resume2 />} />
//       </Routes>
//     </Router>
//   );
// }
const App = () => {
  return (
      <div className="app">
        <Routes> 
          <Route path="/" element={<MainPage />} />
         <Route path="/resume1" element={<Resume1 />} />
         <Route path="/resume2" element={<Resume2 />} />
        </Routes>
      </div>
  );
};
export default App;
