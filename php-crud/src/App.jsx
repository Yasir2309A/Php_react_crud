import "./App.css";
import { Routes, Route } from "react-router-dom";

import Header from "./component/Header";
import Footer from "./component/Footer";
import Home from "./component/Home";
import Form from "./component/Form";
import Listuser from "./component/Listuser";
import Edituser from "./component/Edituser";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Listuser />} />
        <Route path="/form" element={<Form />} />
        <Route path="/list" element={<Listuser />} />
        <Route path="/edituser/:id" element={<Edituser />} />

      </Routes>

      <Footer />
    </>
  );
}

export default App;