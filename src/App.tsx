import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Atmosphere, Header } from "./components";
import { HomePage, DashboardPage, AuthPage } from "./pages";
import { ScrollContext } from "./context/ScrollContext";
import { useRef } from "react";

function AppContent() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <ScrollContext.Provider value={{ scrollRef }}>
      <Atmosphere />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </ScrollContext.Provider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
