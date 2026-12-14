import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';

// 새 포트폴리오: 기본 화면
// 이전 포트폴리오(2023): 주소 뒤에 #v1 을 붙이면 표시 (예: https://phr0929.github.io/portfolio/#v1)
const NewApp = lazy(() => import('./new/NewApp'));
const LegacyApp = lazy(() => import('./App'));

const isLegacy = () => window.location.hash.replace('#', '').startsWith('v1');

// 두 버전의 CSS가 섞이지 않도록, 버전이 바뀌면 페이지를 새로 불러옵니다.
let legacyNow = isLegacy();
window.addEventListener('hashchange', () => {
  if (isLegacy() !== legacyNow) {
    legacyNow = isLegacy();
    window.location.reload();
  }
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Suspense fallback={null}>{legacyNow ? <LegacyApp /> : <NewApp />}</Suspense>
  </React.StrictMode>
);

reportWebVitals();
