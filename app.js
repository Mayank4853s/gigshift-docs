(function () {
  "use strict";

  var toastEl = document.getElementById("copyToast");
  var toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 1800);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text, btn) {
    function markCopied() {
      if (btn) {
        var original = btn.getAttribute("data-orig-label") || btn.textContent;
        btn.setAttribute("data-orig-label", original);
        btn.textContent = "Copied!";
        btn.classList.add("copied");
        setTimeout(function () {
          btn.textContent = original;
          btn.classList.remove("copied");
        }, 1500);
      }
      showToast("Copied to clipboard (" + text.length + " chars)");
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(markCopied).catch(function () {
        if (fallbackCopy(text)) {
          markCopied();
        } else {
          showToast("Copy failed — select and copy manually.");
        }
      });
    } else if (fallbackCopy(text)) {
      markCopied();
    } else {
      showToast("Copy failed — select and copy manually.");
    }
  }

  function updateCounter(field) {
    var limit = parseInt(field.getAttribute("data-limit"), 10);
    var counterId = field.getAttribute("data-counter");
    if (!limit || !counterId) return;
    var counter = document.getElementById(counterId);
    if (!counter) return;
    var len = field.value.length;
    counter.textContent = len + " / " + limit + " chars";
    if (len > limit) {
      counter.classList.add("over");
    } else {
      counter.classList.remove("over");
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var countedFields = document.querySelectorAll("[data-limit][data-counter]");
    countedFields.forEach(function (el) {
      updateCounter(el);
      el.addEventListener("input", function () {
        updateCounter(el);
      });
    });

    var copyButtons = document.querySelectorAll("[data-copy-target], [data-copy-text]");
    copyButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-copy-target");
        if (targetId) {
          var target = document.getElementById(targetId);
          if (target) {
            var val = typeof target.value === "string" ? target.value : target.textContent;
            copyText(val, btn);
          }
          return;
        }
        var raw = btn.getAttribute("data-copy-text");
        if (raw !== null) {
          copyText(raw, btn);
        }
      });
    });
  });
})();
