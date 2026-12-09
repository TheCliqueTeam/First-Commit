import { Route, Routes } from "react-router-dom";
import { useThemeStore } from "./hooks/useThemeStore";
import ProjectsPage from "./features/ProjectPage/components/ProjectPage";
import ProjectPageDetailPage from "./pages/ProjectPage/Detail/ProjectPageDetailPage";
import HomePage from "./pages/HomePage/HomePage";
import Header from "./components/layout/header/Header";
import Footer from "./components/layout/Footer";
import EmailPage from "./pages/EmailPage/EmailPage";
import { ResumePage } from "./pages/ContributorsPage/ResumePage";
import DevlogDetailsPage from "./pages/DevlogsPage/Details/DevlogDetailsPage";
import DevlogPage from "./features/devlogs/components/DevlogPageSection";
import NotFound from "./components/layout/NotFound";
import ContributorsPage from "./pages/ContributorsPage/ContributorsPage";

function App() {
  const theme = useThemeStore((state) => state.theme);

  return (
    <div className="app" data-theme={theme}>
      <Header />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectPageDetailPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/email" element={<EmailPage />} />
          <Route path="/contributors" element={<ContributorsPage />} />
          <Route path="/contributors/:slug" element={<ResumePage />} />
          <Route path="/devlogs/:slug" element={<DevlogDetailsPage />} />
          <Route path="/devlogs" element={<DevlogPage />} />
          <Route
            path="*"
            element={
              <NotFound
                title="Commit"
                content="This route doesn't exist in our repository.
                It may have been rebased, moved, or never committed."
              />
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
