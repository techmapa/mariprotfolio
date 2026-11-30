import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { ALWAYS_ANIMATE } from './lib/motion';
import './index.css';

// Lets the CSS switch off animations for "reduce motion" visitors when ALWAYS_ANIMATE is false.
if (!ALWAYS_ANIMATE) document.documentElement.dataset.motion = 'respect';

createRoot(document.getElementById('root')!).render(<App />);
