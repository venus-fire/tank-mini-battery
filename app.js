function scriptText(block) {
  var parts = [];
  Array.prototype.forEach.call(block.children, function (el) {
    if (el.tagName === "BUTTON") return;
    if (el.classList.contains("script-label") || el.classList.contains("note")) return;
    var part = el.innerText.trim();
    if (!part) return;
    if (el.tagName === "OL") {
      part = Array.prototype.map.call(el.children, function (li, i) {
        var item = li.innerText.replace(/\s+/g, " ").trim()
          .replace(/^(?:\d+[.)]|[a-z][.)])\s+/i, "");
        return (i + 1) + ". " + item;
      }).join("\n");
    } else {
      part = part.split("\n").map(function (line) {
        return line.replace(/[ \t]+/g, " ").trim();
      }).filter(function (line) { return line; }).join("\n");
    }
    parts.push(part);
  });
  return parts.join("\n\n")
    .replace(/^["\u201c\u201d]+/, "")
    .replace(/["\u201c\u201d]+$/, "")
    .trim();
}

function fallback(text) {
  var ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) { /* nothing else to try */ }
  document.body.removeChild(ta);
}

Array.prototype.forEach.call(document.querySelectorAll(".script[data-copy]"), function (block) {
  var btn = document.createElement("button");
  btn.className = "copy";
  btn.type = "button";
  btn.textContent = "copy";
  btn.setAttribute("aria-label", "Copy the command");
  btn.addEventListener("click", function () {
    var text = scriptText(block);
    var done = function () {
      btn.textContent = "copied";
      setTimeout(function () { btn.textContent = "copy"; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
    } else {
      fallback(text);
      done();
    }
  });
  block.appendChild(btn);
});
