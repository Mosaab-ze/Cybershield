import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { DashboardPage } from '@/pages/DashboardPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage';
import { ProfilePage } from '@/pages/auth/ProfilePage';
import { UrlAnalyzerPage } from '@/pages/analyzers/UrlAnalyzerPage';
import { EmailAnalyzerPage } from '@/pages/analyzers/EmailAnalyzerPage';
import { CommandAnalyzerPage } from '@/pages/analyzers/CommandAnalyzerPage';
import { LogAnalyzerPage } from '@/pages/analyzers/LogAnalyzerPage';
import { FileAnalyzerPage } from '@/pages/analyzers/FileAnalyzerPage';
import { AnalyzerPage } from '@/pages/analyzers/AnalyzerPage';
import { AssistantPage } from '@/pages/AssistantPage';
import { ReportsPage } from '@/pages/ReportsPage';
import { SettingsPage } from '@/pages/SettingsPage';

export default function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<DashboardPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/url-analyzer" element={<UrlAnalyzerPage />} />
        <Route path="/email-analyzer" element={<EmailAnalyzerPage />} />
        <Route path="/log-analyzer" element={<LogAnalyzerPage />} />
        <Route path="/command-analyzer" element={<CommandAnalyzerPage />} />
        <Route path="/file-analyzer" element={<FileAnalyzerPage />} />
        <Route path="/analyzer" element={<AnalyzerPage />} />
        <Route path="/assistant" element={<AssistantPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}