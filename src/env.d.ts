// Astro's script attributes omit the browser's render-blocking hint.
declare namespace astroHTML.JSX {
  interface ScriptHTMLAttributes {
    blocking?: 'render';
  }
}
