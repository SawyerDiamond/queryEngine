import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Atmosphere, Header, Footer } from "./components";
import { HomePage, DashboardPage } from "./pages";

function App() {
  return (
    <BrowserRouter>
      <Atmosphere />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
