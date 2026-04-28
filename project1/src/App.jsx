import React from "react";
import Navbar from "./components/Navbar";
import Body from "./components/Body";
import Footer from "./components/Footer";
import Home from "./components/Home";
const App = () => {
  return (
    <div className="app-wrapper">
      <Navbar />

      {/* CENTER LOGIN BOX AREA */}
      <div className="center-area">
        <div className="main-box">
          <h2>Welcome</h2>
          <button>Login</button>
          <button>Register</button>
        </div>
      </div>

      <Body />
      <Footer />
    </div>
  );
};

export default App;