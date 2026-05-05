import { BrowserRouter, Routes, Route } from "react-router-dom";
import Notifications from "./pages/Notifications";
import FilterPage from "./pages/FilterPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Notifications />} />
        <Route path="/filter/:type" element={<FilterPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;