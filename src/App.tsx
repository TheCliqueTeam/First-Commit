import { useThemeStore } from "./hooks/useThemeStore";
import Header from "./components/layout/header/Header";
import Contributors from "./features/home/components/Contributors/Contributors";
import Starter from "./features/home/components/Starter/Starter";

function App() {
  const theme = useThemeStore((s) => s.theme);

  return (
    <div className="app" data-theme={theme}>
      <Header/>
      <Starter/>
      <Contributors/>
    </div>
  );
}

export default App;
