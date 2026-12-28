import { StrictMode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import '../styles/global.css';

/**
 * Renders a page synchronously. The entry script is loaded with
 * blocking="render", so finishing the render inside it means the first
 * paint (and the incoming view-transition snapshot) already has the content.
 */
export function mount(Page) {
  const root = createRoot(document.getElementById('root'));
  flushSync(() => {
    root.render(
      <StrictMode>
        <Page />
      </StrictMode>,
    );
  });
}
