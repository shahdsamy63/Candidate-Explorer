import { BrowserRouter, Routes, Route } from "react-router-dom";
import Discovery from "./pages/Discovery/Discovery";
import Profile from "./pages/Profile/Profile";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Discovery />} />

        <Route path="/profile/:id" element={<Profile />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;