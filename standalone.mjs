import { readFileSync, writeFileSync } from "node:fs";
const read = (name) => readFileSync("dist/" + name, "utf8");
const inline = (file, type) =>
  "data:" + type + ";base64," + readFileSync("dist/" + file).toString("base64");
let html = read("index.html");
const css = read(html.match(/href="\/(assets\/[^"]+.css)"/)[1])
  .replaceAll("/geist.woff2", inline("geist.woff2", "font/woff2"))
  .replaceAll("/fleet.png", inline("fleet.png", "image/png"));
const icon = inline("favicon.svg", "image/svg+xml");
const code = read(html.match(/src="\/(assets\/[^"]+.js)"/)[1])
  .replaceAll("/favicon.svg", icon)
  .replace(/<\/script/gi, "<\\/script");
const notices = [read("ThirdPartyNotices.txt"), read("Geist-OFL.txt")]
  .join("\n")
  .replaceAll("--", "- -");
html = html
  .replace("/favicon.svg", icon)
  .replace(/<script type="module"[^>]*><\/script>/, "")
  .replace(/<link rel="stylesheet"[^>]*>/, () => "<style>" + css + "</style>")
  .replace(
    "</body>",
    () =>
      '<script type="module">' +
      code +
      "</script>\n<!-- " +
      notices +
      " -->\n</body>",
  );
if (
  /\/api\/fleet|https?:\/\/fleetlane|src="\/|href="\/|url\(\/|fetch\(/.test(
    html,
  )
)
  throw new Error("Unexpected external reference");
writeFileSync("Fleetlane.html", html);
