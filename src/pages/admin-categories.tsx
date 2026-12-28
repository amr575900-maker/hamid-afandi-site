import { createRoot } from 'react-dom/client';
import { StandalonePage } from '../components/StandalonePage.tsx';
import '../index.css';

createRoot(document.getElementById('root')!).render(
  <StandalonePage page="admin" adminTab="categories" />
);
