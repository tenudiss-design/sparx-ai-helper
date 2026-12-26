
(function () {
  "use strict";

  if (document.getElementById("sparx-ai-helper")) {
    alert("Sparx AI Helper is already running!");
    return;
  }

  const panel = document.createElement("div");
  panel.id = "sparx-ai-helper";

  panel.innerHTML = `
    <div id="sah-head">
      <span>⚡ Sparx AI Helper</span>
      <button id="sah-close">×</button>
    </div>
    <div id="sah-body">
      <div class="sah-status">AI assistance ready</div>
      <button data-action="question">📘 Maths Question</button>
      <button data-action="image">🖼️ Image Question</button>
      <button data-action="bookwork">📚 Bookwork Revision</button>
      <button data-action="flashcards">🃏 Flashcard Revision</button>
      <button data-action="copy">📋 Copy Page Context</button>
      <div id="sah-message">Select an activity.</div>
    </div>
  `;

  const style = document.createElement("style");
  style.textContent = `
    #sparx-ai-helper {
      position: fixed;
      right: 20px;
      top: 120px;
      width: 260px;
      z-index: 2147483647;
      background: #171923;
      color: white;
      border: 1px solid #444;
      border-radius: 13px;
      box-shadow: 0 8px 30px #0006;
      font-family: Arial, sans-serif;
      overflow: hidden;
    }
    #sah-head {
      padding: 14px;
      background: #1976d2;
      display: flex;
      justify-content: space-between;
      font-weight: bold;
      cursor: move;
    }
    #sah-close {
      border: 0;
      background: transparent;
      color: white;
      font-size: 22px;
      cursor: pointer;
    }
    #sah-body {
      padding: 12px;
      display: grid;
      gap: 9px;
    }
    #sah-body button {
      padding: 11px;
      border: 0;
      border-radius: 7px;
      background: #303747;
      color: white;
      font-weight: bold;
      cursor: pointer;
    }
    #sah-body button:hover {
      background: #1976d2;
    }
    .sah-status {
      color: #81c784;
      font-size: 12px;
    }
    #sah-message {
      font-size: 12px;
      color: #bbb;
      line-height: 1.5;
    }
  `;

  document.head.appendChild(style);
  document.body.appendChild(panel);

  const getPageContext = () => {
    const text = document.body.innerText.slice(0, 12000);

    const labels = Array.from(
      document.querySelectorAll("[aria-label], img[alt]")
    ).map(el =>
      el.getAttribute("aria-label") ||
      el.getAttribute("alt")
    ).filter(Boolean);

    return `
PAGE TEXT:
${text}

IMAGE AND MATH LABELS:
${labels.join("\n")}

NOTE:
Images may require a screenshot supplied separately.
`;
  };

  const prompts = {
    question:
      "Act as a patient maths tutor. Analyse this question, explain the method and show the calculations. Check the result.\n\n",

    image:
      "Act as a visual mathematics tutor. I will provide a screenshot of the question. Identify the diagram, labels, measurements and mathematical information. Explain how to solve it.\n\n",

    bookwork:
      "Help me revise this bookwork. Identify the mathematical concepts and explain the relevant methods. Do not invent missing information.\n\n",

    flashcards:
      "Help me study these flashcards. Identify the question and answer information, explain difficult concepts and quiz me on them.\n\n",

    copy:
      "Here is the accessible page context for analysis:\n\n"
  };

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
  }

  async function launch(action) {
    const prompt = prompts[action] + getPageContext();

    await copyText(prompt);

    if (action === "image") {
      window.open("https://chatgpt.com/", "_blank");
      message("Prompt copied. Attach a screenshot of the question in ChatGPT.");
    } else {
      window.open("https://chatgpt.com/", "_blank");
      message("Context copied. Paste it into ChatGPT.");
    }
  }

  function message(text) {
    document.getElementById("sah-message").textContent = text;
  }

  panel.querySelectorAll("[data-action]").forEach(button => {
    button.addEventListener("click", () => {
      launch(button.dataset.action);
    });
  });

  document.getElementById("sah-close").onclick = () => {
    panel.remove();
    style.remove();
  };

  // Allow the panel to be dragged
  const head = document.getElementById("sah-head");
  let dragging = false;
  let offsetX = 0;
  let offsetY = 0;

  head.addEventListener("mousedown", e => {
    if (e.target.id === "sah-close") return;
    dragging = true;
    offsetX = e.clientX - panel.offsetLeft;
    offsetY = e.clientY - panel.offsetTop;
  });

  document.addEventListener("mousemove", e => {
    if (!dragging) return;
    panel.style.left = (e.clientX - offsetX) + "px";
    panel.style.top = (e.clientY - offsetY) + "px";
    panel.style.right = "auto";
  });

  document.addEventListener("mouseup", () => {
    dragging = false;
  });

  message("Helper installed successfully!");
  console.log("Sparx AI Helper loaded.");
})();
