import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import { Navbar } from "./components/Navbar";
import MyCollections from "./pages/MyCollections";
import Orders from "./pages/Orders";
import ProductDetail from "./components/ProductDetail";
import { UserDetails } from "./pages/UserDetails";

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/mycollections" element={<MyCollections/>}/>
          <Route path="/orders" element={<Orders/>}/>
          <Route path="/products/:id" element={<ProductDetail/>}/>
          <Route path="/userdetails" element={<UserDetails/>}/>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
