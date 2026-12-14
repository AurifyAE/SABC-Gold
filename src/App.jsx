import { SpotRateProvider } from "./context/SpotRateContext";
import "./App.css";
import TvScreen from "./pages/tvscreenView";
import { Navigate, Route, Routes } from "react-router-dom";

function App() {
  return (
    <SpotRateProvider>
      <Routes>
        <Route path="/" element={<TvScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SpotRateProvider>
  );
}

export default App;
