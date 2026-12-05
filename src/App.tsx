import { useThemeStore } from "./hooks/useThemeStore";
import NotFound from "./components/layout/NotFound";
import HomePage from "./pages/HomePage/HomePage";
import Header from "./components/layout/header/Header";
import Footer from "./components/layout/Footer";

function App() {
  const theme = useThemeStore((state) => state.theme);

  return (
    <div className="app" data-theme={theme}>
      <NotFound />
      <Header/>
      <HomePage/>
      <Footer/>
    </div>
  );
}

export default App;