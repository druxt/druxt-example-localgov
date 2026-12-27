'use strict';

const fs = require('fs');
const path = require('path');
const module$1 = require('module');
const child_process = require('child_process');

const nuxtCli = (root) => {
  const from = module$1.createRequire(path.join(root, "package.json"));
  const fromNuxt = module$1.createRequire(from.resolve("nuxt/package.json"));
  const fromCli = module$1.createRequire(fromNuxt.resolve("@nuxt/cli/package.json"));
  return { ...fromCli("./dist/cli-banner.js"), env: fromCli("std-env") };
};
const badge = (nuxt, {
  url = process.env.DRUXT_EXAMPLE_URL,
  mark = process.env.DRUXT_EXAMPLE_MARK,
  webcontainer = !!process.versions.webcontainer,
  cli = nuxtCli
} = {}) => {
  if (url) {
    nuxt.hook("listen", (server, listener) => {
      listener.url = url;
    });
  }
  if (mark) {
    nuxt.hook("render:setupMiddleware", (app) => {
      app.use((request, response, next) => {
        if (request.headers["x-example-mark"] === "ask") {
          response.setHeader("X-Example-Mark", mark);
        }
        next();
      });
    });
  }
  if (!webcontainer) return;
  nuxt.hook("build:done", () => {
    try {
      const { env, showBanner } = cli(nuxt.options.rootDir);
      const { isMinimal } = env;
      env.isMinimal = false;
      try {
        showBanner(nuxt, false);
      } finally {
        env.isMinimal = isMinimal;
      }
    } catch (e) {
    }
  });
};

const COLORS = {
  bar: "bar",
  barText: "bar-text",
  button: "button",
  buttonText: "button-text",
  accent: "accent",
  accentText: "accent-text",
  ink: "ink",
  mutedInk: "ink-2",
  paper: "paper",
  tint: "paper-2",
  line: "line",
  font: "font",
  mono: "mono"
};
const DEFAULTS = {
  bar: "#16202b",
  barText: "#e5ecf1",
  button: "#68cb9f",
  buttonText: "#08121b",
  accent: "#036397",
  accentText: "#ffffff",
  ink: "#1f2937",
  mutedInk: "#526071",
  paper: "#ffffff",
  tint: "#f4f7fa"
};
const PAIRS = [
  ["barText", "bar"],
  ["buttonText", "button"],
  ["accentText", "accent"],
  ["accent", "paper"],
  ["accent", "tint"],
  ["ink", "paper"],
  ["ink", "tint"],
  ["mutedInk", "paper"],
  ["mutedInk", "tint"]
];
const channels = (hex) => {
  const [, digits] = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(hex) || [];
  if (!digits) return null;
  const pairs = digits.length === 3 ? [...digits].map((one) => one + one) : digits.match(/../g);
  return pairs.map((pair) => parseInt(pair, 16) / 255);
};
const light = (rgb) => rgb.map((c) => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4).reduce((sum, c, index) => sum + c * [0.2126, 0.7152, 0.0722][index], 0);
const contrast = (one, two) => {
  const [low, high] = [light(one), light(two)].sort((a, b) => a - b);
  return (high + 0.05) / (low + 0.05);
};
const mix = (top, under, share) => top.map((c, index) => c * share + under[index] * (1 - share));
const faintColors = (colors = {}) => {
  const all = Object.fromEntries(
    Object.entries({ ...DEFAULTS, ...colors }).map(([name, value]) => [
      name,
      channels(value)
    ])
  );
  const { bar, barText, button } = all;
  const checks = PAIRS.map(([text, ground]) => [
    `${text} on ${ground}`,
    all[text],
    all[ground]
  ]);
  if (bar && barText && button) {
    checks.push([
      "barText on a pressed button",
      barText,
      mix(button, bar, 0.24)
    ]);
    checks.push(["quiet text on bar", mix(barText, bar, 0.75), bar]);
  }
  return checks.filter(([, text, ground]) => text && ground).map(([name, text, ground]) => [name, contrast(text, ground)]).filter(([, ratio]) => ratio < 4.5).map(([name, ratio]) => `${name}: ${ratio.toFixed(2)} to 1`);
};
const colorStyles = (colors = {}) => {
  const rules = Object.entries(colors).map(([name, value]) => {
    if (!COLORS[name]) {
      throw new Error(
        `druxtExample.colors has no "${name}". It has: ${Object.keys(
          COLORS
        ).join(", ")}.`
      );
    }
    if (/[;{}<]/.test(value)) {
      throw new Error(`druxtExample.colors.${name} is not one value: ${value}`);
    }
    return `--druxt-example-${COLORS[name]}:${value}`;
  });
  if (colors.bar) {
    rules.push("--druxt-example-bar-mark:var(--druxt-example-bar-text)");
  }
  return rules.length ? `html:root{${rules.join(";")}}` : "";
};

const FILE = /^(?:[\w@[\]-][\w@.[\]-]*\/)*[\w@[\]-][\w@.[\]-]*\.(?:vue|js|mjs|ts|css|less|sass|scss|json)$/;
const NOT = /(?:^|\/)(?:node_modules|dist|package-lock\.json)(?:\/|$)/;
const isShown = (root, file) => {
  if (!file || !FILE.test(file) || NOT.test(file)) return false;
  try {
    return fs.statSync(path.join(root, file)).isFile();
  } catch (e) {
    return false;
  }
};
const reader = (root) => (req, res) => {
  let file = "";
  try {
    file = decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "");
  } catch (e) {
  }
  if (!isShown(root, file)) {
    res.statusCode = 404;
    return res.end();
  }
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  fs.createReadStream(path.join(root, file)).pipe(res);
};
const PLACES = [
  "assets",
  "components",
  "layouts",
  "lib",
  "locales",
  "middleware",
  "mixins",
  "pages",
  "plugins",
  "store",
  "utils",
  "nuxt.config.js"
];
const copyFiles = (root, to, more = []) => {
  const copy = (path$1) => {
    if (isShown(root, path$1)) {
      fs.mkdirSync(path.dirname(path.join(to, path$1)), { recursive: true });
      fs.copyFileSync(path.join(root, path$1), path.join(to, path$1));
      return;
    }
    let names = [];
    try {
      names = fs.readdirSync(path.join(root, path$1));
    } catch (e) {
    }
    names.map((name) => `${path$1}/${name}`).filter(
      (one) => !NOT.test(one) && !fs.lstatSync(path.join(root, one)).isSymbolicLink()
    ).forEach(copy);
  };
  (/* @__PURE__ */ new Set([...PLACES, ...more])).forEach(copy);
};
const words = (command) => (command.match(/(?:"[^"]*"|'[^']*'|\S)+/g) || []).map(
  (word) => word.replace(/"([^"]*)"|'([^']*)'/g, "$1$2")
);
const own = ({ headers = {} }) => {
  const from = headers["sec-fetch-site"];
  if (from) return from === "same-origin";
  const { origin, host } = headers;
  return !origin || origin.replace(/^https?:\/\//, "") === host;
};
const opener = (root, {
  run = child_process.spawn,
  editor = process.env.EDITOR || "code",
  platform = process.platform,
  wait = 1e3
} = {}) => (req, res) => {
  const file = new URL(req.url, "http://localhost").searchParams.get("file");
  let replied = false;
  const reply = (status) => {
    if (replied) return;
    replied = true;
    res.statusCode = status;
    res.end();
  };
  if (req.method !== "POST") return reply(405);
  if (!own(req)) return reply(403);
  if (!isShown(root, file)) return reply(404);
  const options = { cwd: root, stdio: "ignore" };
  let child;
  try {
    if (platform === "win32") {
      child = run(`${editor} "${file}"`, [], {
        ...options,
        shell: true,
        windowsHide: true
      });
    } else {
      const [command, ...args] = words(editor);
      child = run(command, [...args, file], { ...options, detached: true });
    }
  } catch (e) {
    return reply(501);
  }
  child.once("error", () => reply(501));
  child.once("exit", (code) => reply(code === 0 ? 204 : 501));
  child.once("spawn", () => {
    child.unref();
    setTimeout(() => reply(204), wait);
  });
};

const SOURCE = "_example/source";
const OPEN = "_example/open";

const KEY = "druxt-example";
const NO_NOTES = "druxt-example-no-notes";

const beforeDrawing = (shown) => `try{var k=JSON.parse(localStorage.getItem('${KEY}')||'{}');if((typeof k.notes=='boolean'?k.notes:${shown})===false)document.documentElement.classList.add('${NO_NOTES}')}catch(e){}`;
const filesOf = (steps) => {
  if (!steps.endsWith(".json")) return [];
  return JSON.parse(fs.readFileSync(steps, "utf8")).map(({ file }) => file || "");
};
const DruxtExampleModule = function(moduleOptions = {}) {
  const { nuxt, options: site } = this;
  const enabled = site.druxtExample !== false;
  const options = {
    name: "",
    source: "",
    branch: "HEAD",
    directory: "",
    docs: "https://druxtjs.org",
    discord: "",
    notice: "",
    stackblitz: "",
    intro: "",
    steps: "",
    control: "",
    status: "",
    text: "",
    language: "",
    id: "",
    examples: void 0,
    sticky: true,
    links: [],
    reset: "",
    colors: {},
    notes: true,
    code: true,
    css: true,
    ...site.druxtExample || {},
    ...moduleOptions
  };
  const file = (path$1, otherwise) => path$1 ? nuxt.resolver.resolvePath(path$1) : path.resolve(__dirname, "runtime", otherwise);
  site.build.transpile = site.build.transpile || [];
  for (const entry of ["@druxt/example-tools", __dirname]) {
    if (!site.build.transpile.includes(entry)) site.build.transpile.push(entry);
  }
  nuxt.hook("components:dirs", (dirs) => {
    dirs.push({ path: path.join(__dirname, "components") });
  });
  this.addPlugin({
    src: path.resolve(__dirname, "../templates/plugin.js"),
    fileName: "druxt-example/plugin.js",
    // On the server too: the requests a page's render makes are handed to
    // the browser through the Nuxt payload.
    mode: "all",
    options: {
      // By path: webpack 4 ignores the package's `exports` map.
      runtime: path.resolve(__dirname, "runtime"),
      steps: file(options.steps, "no-steps.js"),
      control: file(options.control, "no-control.js"),
      status: file(options.status, "no-status.js"),
      text: file(options.text, "no-text.js"),
      language: file(options.language, "no-language.js"),
      reset: file(options.reset, "no-reset.js"),
      tools: {
        enabled,
        lang: ((site.head || {}).htmlAttrs || {}).lang || "",
        id: options.id,
        examples: options.examples,
        sticky: options.sticky,
        links: options.links,
        name: options.name,
        source: options.source,
        branch: options.branch,
        directory: options.directory,
        docs: options.docs,
        discord: options.discord,
        notice: options.notice,
        stackblitz: options.stackblitz,
        intro: options.intro,
        notes: options.notes,
        code: !!options.code,
        canOpen: !!site.dev
      }
    }
  });
  if (!enabled) return;
  if (options.css) {
    site.css = site.css || [];
    site.css.push(path.resolve(__dirname, "assets/example-tools.css"));
  }
  const head = site.head = site.head || {};
  const styles = colorStyles(options.colors);
  for (const line of faintColors(options.colors)) {
    console.warn(`druxtExample.colors are hard to read. ${line}, not 4.5.`);
  }
  if (styles) {
    head.style = [
      ...head.style || [],
      { hid: "druxt-example-colors", cssText: styles }
    ];
  }
  if (!options.sticky) {
    head.style = [
      ...head.style || [],
      {
        hid: "druxt-example-sticky",
        cssText: "html:root{--druxt-example-bar-height:0px}html:root [data-druxt-example='bar']{position:relative}"
      }
    ];
  }
  head.script = [
    ...head.script || [],
    { hid: "druxt-example", innerHTML: beforeDrawing(!!options.notes) }
  ];
  head.__dangerouslyDisableSanitizersByTagID = {
    ...head.__dangerouslyDisableSanitizersByTagID,
    "druxt-example": ["innerHTML"],
    "druxt-example-colors": ["cssText"],
    "druxt-example-sticky": ["cssText"]
  };
  this.extendBuild((config) => {
    config.module.rules.push({
      test: /\.vue$/,
      include: site.srcDir,
      exclude: [/node_modules/, __dirname],
      enforce: "post",
      loader: path.resolve(__dirname, "../loader.js"),
      options: { root: site.srcDir }
    });
  });
  if (options.code) {
    this.addServerMiddleware({
      path: `/${SOURCE}`,
      handler: reader(site.srcDir)
    });
    nuxt.hook("generate:done", ({ distPath }) => {
      copyFiles(site.srcDir, path.join(distPath, SOURCE), [
        ...Array.isArray(options.code) ? options.code : [],
        ...filesOf(file(options.steps, "no-steps.js"))
      ]);
    });
  }
  if (site.dev) {
    this.addServerMiddleware({ path: `/${OPEN}`, handler: opener(site.srcDir) });
    badge(nuxt);
  }
};

module.exports = DruxtExampleModule;
