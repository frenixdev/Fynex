import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      {/* <Route element={< />} />
      <Route element={< />} /> */}
    </Routes>
  );
}

export default App;
