import ReactDOMServer from "react-dom/server";
import { createInertiaApp } from "@inertiajs/react";
import createServer from "@inertiajs/react/server";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import ZiggyRoute from "ziggy-js";

const appName = process.env.APP_NAME || "Laravel";

createServer((page) => {
  return createInertiaApp({
    render: ReactDOMServer.renderToString,
    page,
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
      resolvePageComponent(
        `./Pages/${name}.tsx`,
        import.meta.glob("./Pages/**/*.tsx")
      ),
    setup: ({ App, props }) => {
      globalThis.route = ZiggyRoute;

      return <App {...props} />;
    },
  });
});
