import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./Register";
import Login from "./Login";

function App() {

  return (

    <BrowserRouter basename="/react">

      <Routes>

        <Route path="/" element={<Register />} />

        <Route path="/login" element={<Login />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
