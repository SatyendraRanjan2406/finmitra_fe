import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { FirstTimeLanguagePopup } from "./components/FirstTimeLanguagePopup";
import { Header } from "./components/Header";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Questionnaire from "./pages/Questionnaire";
import Dashboard from "./pages/Dashboard";
import ProductDetails from "./pages/ProductDetails";
import FinancialHealth from "./pages/FinancialHealth";
import AICompanion from "./pages/AICompanion";
import Recommendations from "./pages/Recommendations";
import TrainingSection from "./pages/TrainingSection";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, needsQuestionnaire, initialized } = useAuth();

  // Wait until auth context has read localStorage to avoid redirecting
  // prematurely on page refresh.
  if (!initialized) {
    return null; // or a small loading placeholder if you prefer
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  if (needsQuestionnaire && window.location.pathname !== '/questionnaire') {
    return <Navigate to="/questionnaire" replace />;
  }

  return <>{children}</>;
};

const AppContent = () => {
  const { i18n } = useTranslation();

  // Update HTML lang attribute when language changes
  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <>
      <FirstTimeLanguagePopup />
      <Header />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/questionnaire" element={<ProtectedRoute><Questionnaire /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/product/:productName" element={<ProtectedRoute><ProductDetails /></ProtectedRoute>} />
        <Route path="/financial-health" element={<ProtectedRoute><FinancialHealth /></ProtectedRoute>} />
        <Route path="/training/:sectionId" element={<ProtectedRoute><TrainingSection /></ProtectedRoute>} />
        <Route path="/ai-companion" element={<ProtectedRoute><AICompanion /></ProtectedRoute>} />
        <Route path="/recommendations" element={<ProtectedRoute><Recommendations /></ProtectedRoute>} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <LanguageProvider>
          <AuthProvider>
            <AppContent />
          </AuthProvider>
        </LanguageProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
