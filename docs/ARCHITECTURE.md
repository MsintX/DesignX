# DesignX — Architecture Draft

## Technology

DesignX targets framework-independent Web applications.

- TypeScript
- HTML
- CSS
- Native Custom Elements / Web Components

The core library should not require React, Vue, or another rendering framework.

## Component Model

Custom Elements use the `dx-` prefix. Example names:

- `dx-button`
- `dx-text-box`
- `dx-toggle-switch`
- `dx-dialog`

The examples are naming proposals; the public API is not frozen yet.

## Styling API

The intended customization surface combines:

1. **CSS Custom Properties** for theme, color, typography, dimensions, and motion.
2. **CSS Parts** for deeper styling of internals where Shadow DOM is used.

## Shadow DOM

Use Shadow DOM selectively rather than universally. Simple controls may remain in Light DOM; complex overlays and controls may use Shadow DOM when encapsulation is useful. The final decision is component-specific.

## Events

Use native DOM events where their semantics fit, and DesignX custom events for component-specific behavior. Custom events use the `dx-` prefix (for example, `dx-change` and `dx-value-changed`). Bubbling and composed behavior should be explicitly defined for each event.

## Compatibility

Prefer platform APIs and progressive enhancement. Avoid imposing a framework or build system on consumers until the component implementation requires one.
