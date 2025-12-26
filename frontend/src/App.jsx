import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import LogIn from "./component/LogIn";
import SignIn from "./component/SignIn";
import Home from "./component/Home";
import MyAccount from "./component/MyAccount";
import Records from "./component/Records";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LogIn />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/myaccount" element={<MyAccount />} />
        <Route path="/records" element={<Records />} />
      </Routes>
    </Router>
  );
}

export default App;
