import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import DetailsPage from "./pages/DetailsPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/details/:id" element={<DetailsPage />} />
      { /*
      <Route element={< />} /> */}
    </Routes>
  );
}

export default App;
