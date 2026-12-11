/* Runtime cloud endpoint configuration for Cognito.
   Empty apiBaseUrl uses same-origin (/api/...), while static CDN mirrors
   (e.g., GitHub Pages) set apiBaseUrl to the live backend server URL. */
window.COGNITO_RUNTIME_CONFIG = Object.assign(
  {
    apiBaseUrl: "",
  },
  window.COGNITO_RUNTIME_CONFIG || {},
);
