const terminal = document.getElementById("terminal");
const input = document.getElementById("input");

const COMMANDS = [
  "help",
  "about",
  "projects",
  "oss",
  "links",
  "contact",
  "ls",
  "cat",
  "whoami",
  "clear",
  "cls",
];

const FILES = {
  "about.txt": () =>
    [
      "hi, i'm vidde.",
      "systems & backend dev working mostly with Rust, C++, C#, and Python.",
      "building Windows tools, CLI utilities, and doing reverse engineering & game hacking on the side.",
    ].join("\n"),
  "projects.txt": () => [
    '<span class="accent">clamshell</span> (Windows 11 x64, Rust)',
    "  Turn a Windows 11 laptop into a lid-closed home server with one switch.",
    "  Native WebView2 app, tray icon, web dashboard, Docker/WSL2/service controls, optional MCP.",
    '  Repo:    <a href="https://github.com/vidde7/clamshell" target="_blank" rel="noopener">https://github.com/vidde7/clamshell</a>',
    '  Install: <span class="muted">irm https://raw.githubusercontent.com/vidde7/clamshell/main/install.ps1 | iex</span>',
    "",
    '<span class="accent">CarbonInjector</span> (Windows, C#)',
    "  Windows DLL injector written in C# with x64/x86 support.",
    '  Repo:    <a href="https://github.com/vidde7/CarbonInjector" target="_blank" rel="noopener">https://github.com/vidde7/CarbonInjector</a>',
    "",
    '<span class="accent">CS2-external-box-esp</span> (Windows, C#)',
    "  Small C# CS2 external ESP learning project with boxes and a step-by-step walkthrough.",
    '  Repo:    <a href="https://github.com/vidde7/CS2-external-box-esp" target="_blank" rel="noopener">https://github.com/vidde7/CS2-external-box-esp</a>',
    "",
    '<span class="accent">Crosshair-Overlay</span> (Windows, C#)',
    "  Lightweight customizable desktop crosshair overlay.",
    '  Repo:    <a href="https://github.com/vidde7/Crosshair-Overlay" target="_blank" rel="noopener">https://github.com/vidde7/Crosshair-Overlay</a>',
    "",
    '<span class="accent">terminal-website</span> (HTML/CSS/JS)',
    "  This interactive terminal site.",
    '  Repo:    <a href="https://github.com/vidde7/terminal-website" target="_blank" rel="noopener">https://github.com/vidde7/terminal-website</a>',
    "",
    '<span class="accent">krux.lol</span> (Org)',
    '  Site:    <a href="https://krux.lol" target="_blank" rel="noopener">https://krux.lol</a> (<a href="https://github.com/kruxdevelopment" target="_blank" rel="noopener">github.com/kruxdevelopment</a>)',
  ].join("\n"),
  "oss.txt": () => [
    "selected merged open-source contributions:",
    '  - <a href="https://github.com/mullvad/gotatun" target="_blank" rel="noopener">mullvad/gotatun</a> (Rust)',
    '  - <a href="https://github.com/mxsm/rocketmq-rust" target="_blank" rel="noopener">mxsm/rocketmq-rust</a> (Rust)',
    '  - <a href="https://github.com/esploro-group" target="_blank" rel="noopener">esploro-group</a>: autoxgb, regulus, sigc, eventindex (Python/Java/Rust)',
    '  - <a href="https://github.com/GeekLuffy/ZeroDrag" target="_blank" rel="noopener">GeekLuffy/ZeroDrag</a> (Rust)',
    '  - <a href="https://github.com/local-llm-net/llmdot" target="_blank" rel="noopener">local-llm-net/llmdot</a> (C#/.NET)',
    '  - <a href="https://github.com/RustJX/rustjx" target="_blank" rel="noopener">RustJX/rustjx</a> (Rust)',
    '  - <a href="https://github.com/decionis/agent-safe-pipeline" target="_blank" rel="noopener">decionis/agent-safe-pipeline</a>',
  ].join("\n"),
  "links.txt": () => [
    'GitHub:  <a href="https://github.com/vidde7" target="_blank" rel="noopener">https://github.com/vidde7</a>',
    'Org:     <a href="https://github.com/kruxdevelopment" target="_blank" rel="noopener">https://github.com/kruxdevelopment</a>',
    'Website: <a href="https://krux.lol" target="_blank" rel="noopener">https://krux.lol</a>',
  ].join("\n"),
};

const history = [];
let historyIndex = -1;

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function scrollToBottom() {
  window.scrollTo(0, document.body.scrollHeight);
}

function appendHtml(html, className = "block") {
  const div = document.createElement("div");
  div.className = className;
  div.innerHTML = html;
  terminal.appendChild(div);
  scrollToBottom();
}

function appendPromptLine(rawCommand) {
  appendHtml(
    `<span class="prompt">vidde7@home:~$</span> ${escapeHtml(rawCommand)}`,
    "line"
  );
}

function cmdButton(name) {
  return `<button type="button" class="cmd-btn" data-cmd="${name}">${name}</button>`;
}

function runCommand(raw) {
  const trimmed = raw.trim();
  appendPromptLine(trimmed);

  if (!trimmed) {
    return;
  }

  history.push(trimmed);
  historyIndex = history.length;

  const [cmdRaw, ...args] = trimmed.split(/\s+/);
  const cmd = cmdRaw.toLowerCase();

  switch (cmd) {
    case "help":
      appendHtml(
        [
          `${cmdButton("about")}       - short intro`,
          `${cmdButton("projects")}    - things i've built`,
          `${cmdButton("oss")}         - open-source contributions`,
          `${cmdButton("links")}       - github & org`,
          `${cmdButton("ls")}          - list files`,
          `cat &lt;file&gt;  - read a file`,
          `${cmdButton("whoami")}      - current user`,
          `${cmdButton("clear")}       - clear screen`,
        ].join("\n")
      );
      break;

    case "about":
      appendHtml(FILES["about.txt"]());
      break;

    case "projects":
    case "clamshell":
      appendHtml(FILES["projects.txt"]());
      break;

    case "oss":
      appendHtml(FILES["oss.txt"]());
      break;

    case "links":
    case "contact":
      appendHtml(FILES["links.txt"]());
      break;

    case "whoami":
      appendHtml("vidde7");
      break;

    case "ls":
      appendHtml(
        Object.keys(FILES)
          .map((f) => `<button type="button" class="cmd-btn" data-cmd="cat ${f}">${f}</button>`)
          .join("   ")
      );
      break;

    case "cat": {
      const target = args[0];
      if (!target) {
        appendHtml('<span class="err">usage: cat &lt;file&gt;</span>');
      } else if (Object.prototype.hasOwnProperty.call(FILES, target)) {
        appendHtml(FILES[target]());
      } else {
        appendHtml(`<span class="err">cat: ${escapeHtml(target)}: no such file</span>`);
      }
      break;
    }

    case "clear":
    case "cls":
      terminal.innerHTML = "";
      break;

    default:
      appendHtml(
        `<span class="err">command not found:</span> ${escapeHtml(cmdRaw)} <span class="muted">(type 'help')</span>`
      );
  }
}

function typeIntro() {
  const line = document.createElement("div");
  line.className = "block";
  const prefix = document.createElement("span");
  prefix.className = "prompt";
  prefix.textContent = "vidde7@home:~$ ";
  const textSpan = document.createElement("span");
  line.appendChild(prefix);
  line.appendChild(textSpan);
  terminal.appendChild(line);

  const msg = "type 'help' for commands";
  let i = 0;

  function step() {
    if (i < msg.length) {
      textSpan.textContent += msg[i++];
      setTimeout(step, 28);
    }
  }

  step();
}

terminal.addEventListener("click", (event) => {
  const btn = event.target.closest(".cmd-btn");
  if (btn && btn.dataset.cmd) {
    runCommand(btn.dataset.cmd);
    input.focus();
  }
});

document.addEventListener("click", () => {
  const selection = window.getSelection();
  if (!selection || selection.toString().length === 0) {
    input.focus();
  }
});

window.addEventListener("load", () => {
  typeIntro();
  input.focus();
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const value = input.value;
    input.value = "";
    runCommand(value);
    return;
  }

  if (event.ctrlKey && event.key.toLowerCase() === "l") {
    event.preventDefault();
    terminal.innerHTML = "";
    return;
  }

  if (event.key === "ArrowUp") {
    event.preventDefault();
    if (history.length > 0 && historyIndex > 0) {
      historyIndex--;
      input.value = history[historyIndex];
    }
    return;
  }

  if (event.key === "ArrowDown") {
    event.preventDefault();
    if (historyIndex < history.length - 1) {
      historyIndex++;
      input.value = history[historyIndex];
    } else {
      historyIndex = history.length;
      input.value = "";
    }
    return;
  }

  if (event.key === "Tab") {
    event.preventDefault();
    const val = input.value.trim().toLowerCase();
    if (!val) return;
    if (val.startsWith("cat ")) {
      const partial = val.slice(4);
      const match = Object.keys(FILES).find((f) => f.startsWith(partial));
      if (match) input.value = `cat ${match}`;
    } else {
      const match = COMMANDS.find((c) => c.startsWith(val));
      if (match) input.value = match;
    }
  }
});
