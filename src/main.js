import { renderButtonGallery } from './components/button.js';

const app = document.querySelector('#app');
app.innerHTML = `
  <header class="dx-titlebar">
    <div class="dx-titlebar__title">DesignX Gallery</div>
    <div class="dx-titlebar__subtitle">Fluent components · Native HTML / CSS / JavaScript</div>
  </header>
  <main class="dx-gallery">
    <aside class="dx-sidebar" aria-label="组件分类">
      <div class="dx-sidebar__heading">COMPONENTS</div>
      <button class="dx-nav-item is-active" type="button">Buttons</button>
      <button class="dx-nav-item" type="button" disabled>Basic input</button>
      <button class="dx-nav-item" type="button" disabled>Text</button>
      <button class="dx-nav-item" type="button" disabled>Status &amp; info</button>
      <button class="dx-nav-item" type="button" disabled>Navigation</button>
      <button class="dx-nav-item" type="button" disabled>View</button>
      <button class="dx-nav-item" type="button" disabled>Dialogs</button>
    </aside>
    <section class="dx-content" aria-live="polite">
      <div class="dx-page-heading">
        <div>
          <div class="dx-eyebrow">BASIC INPUT</div>
          <h1>Buttons</h1>
          <p>Button variants translated from the React Fluent implementation.</p>
        </div>
      </div>
      <div id="button-gallery"></div>
    </section>
  </main>
`;

renderButtonGallery(document.querySelector('#button-gallery'));
