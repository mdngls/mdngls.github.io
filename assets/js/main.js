"use strict";

/*
  Michael De Angelis — personal site
  Two small behaviours: the resume track switcher and the copy-email button.
  Everything else on the page works without JavaScript.
*/

/* ---------- Resume tabs ---------- */

function initResumeTabs() {
  var tabs = Array.prototype.slice.call(
    document.querySelectorAll(".resume-tabs__tab")
  );
  if (tabs.length === 0) {
    return;
  }

  function selectTab(tab, moveFocus) {
    tabs.forEach(function (item) {
      var selected = item === tab;
      item.setAttribute("aria-selected", selected ? "true" : "false");
      item.tabIndex = selected ? 0 : -1;

      var panel = document.getElementById(item.getAttribute("aria-controls"));
      if (panel) {
        panel.hidden = !selected;
      }
    });

    if (moveFocus) {
      tab.focus();
    }
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      selectTab(tab, false);
    });

    /* Arrow keys move between tabs, per the ARIA tabs pattern. */
    tab.addEventListener("keydown", function (event) {
      var nextIndex = null;

      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        selectTab(tabs[nextIndex], true);
      }
    });
  });
}

/* ---------- Copy email ---------- */

function initCopyEmail() {
  var button = document.getElementById("copy-email");
  if (!button) {
    return;
  }

  var originalLabel = button.textContent.trim();
  var resetTimer = null;

  function showFeedback(message) {
    button.textContent = message;
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(function () {
      button.textContent = originalLabel;
    }, 2000);
  }

  button.addEventListener("click", function () {
    var email = button.getAttribute("data-email");

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        function () {
          showFeedback("Copied");
        },
        function () {
          showFeedback(email);
        }
      );
    } else {
      /* Older browsers: fall back to showing the address to copy by hand. */
      showFeedback(email);
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  initResumeTabs();
  initCopyEmail();
});
