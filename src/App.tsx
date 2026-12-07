import { Route , Routes } from "react-router-dom";
import { useThemeStore } from "./hooks/useThemeStore";
import NotFound from "./components/layout/NotFound";
import HomePage from "./pages/HomePage/HomePage";
import Header from "./components/layout/header/Header";
import Footer from "./components/layout/Footer";
import DevlogPage from "./features/home/components/devlogs-page/DevlogPageSection";


function App() {
  const theme = useThemeStore((state) => state.theme);

  return (
    <div className="app" data-theme={theme}>
      <Header/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/devlog-page" element={<DevlogPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer/>
    </div>
  );
}

export default App;