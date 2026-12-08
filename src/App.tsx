import { Route , Routes } from "react-router-dom";
import { useThemeStore } from "./hooks/useThemeStore";
import HomePage from "./pages/HomePage/HomePage";
import Header from "./components/layout/header/Header";
import Footer from "./components/layout/Footer";
import DevlogDetailsPage from "./pages/DevlogsPage/Details/DevlogDetailsPage";

function App() {
  const theme = useThemeStore((state) => state.theme);

  return (
    <div className="app" data-theme={theme}>
      <Header/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/devlogs/:slug"
          element={<DevlogDetailsPage />}
        />
      </Routes>
      <Footer/>
    </div>
  );
}

export default App;
