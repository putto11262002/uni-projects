// backend/server.js
const express = require("express");
const path = require("path");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const { StaticRouter } = require("react-router-dom");
const { QueryClientProvider, QueryClient } = require("@tanstack/react-query");
const App = require("./path-to-your-react-app"); // Import your React App component
const queryClient = new QueryClient();

const app = express();

app.use(express.static(path.join(__dirname, "public")));

app.get("*", (req, res) => {
  const context = {};

  const appHtml = ReactDOMServer.renderToString(
    <StaticRouter location={req.url} context={context}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </StaticRouter>
  );

  const indexHtml = path.resolve(__dirname, "public/index.html");
  const html = indexHtml.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );

  res.send(html);
});

const port = process.env.PORT || 3002;
app.listen(port, () => {
  console.log(`Admin server is running on port ${port}`);
});
