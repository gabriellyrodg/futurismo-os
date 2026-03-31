import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { HUD } from "./components/HUD";
import { useAuth } from "./_core/hooks/useAuth";
import Home from "./pages/Home";
import Education from "./pages/Education";
import Quiz from "./pages/Quiz";
import Game from "./pages/Game";
import Ranking from "./pages/Ranking";
import Chatbot from "./pages/Chatbot";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import BottomNav from "./components/BottomNav";

function Router() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      <Navigation />
      {isAuthenticated && <HUD />}
      <main className={isAuthenticated ? "pt-40 md:pt-44 pb-20 md:pb-0" : ""}>
        <Switch>
          <Route path={"/login"} component={Login} />
          <Route path={"/"} component={Home} />
          <Route path={"/education"} component={Education} />
          <Route path={"/quiz"} component={Quiz} />
          <Route path={"/game"} component={Game} />
          <Route path={"/ranking"} component={Ranking} />
          <Route path={"/chatbot"} component={Chatbot} />
          <Route path={"/profile"} component={Profile} />
          <Route path={"/404"} component={NotFound} />
          {/* Final fallback route */}
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <BottomNav />
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <div className="relative min-h-screen">
          <div className="animated-bg" />
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </div>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
