import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';

const ExhibitionPage = lazy(() => import('./pages/ExhibitionPage'));
const InvitationPage = lazy(() => import('./pages/InvitationPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
const QnAPage = lazy(() => import('./pages/QnAPage'));
const HistoryPage = lazy(() => import('./pages/HistoryPage'));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/exhibition" replace />} />
            <Route path="/exhibition" element={<ExhibitionPage />} />
            <Route path="/invitation" element={<InvitationPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/qna" element={<QnAPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="*" element={<Navigate to="/exhibition" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
