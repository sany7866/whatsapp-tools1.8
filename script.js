// =============================
// Tab System
// =============================
function showTab(tabId) {
  const tabs = document.querySelectorAll('.tab-content');
  tabs.forEach(tab => {
    tab.style.display = "none";
    tab.classList.remove('active');
  });

  const selectedTab = document.getElementById(tabId);
  if (selectedTab) {
    selectedTab.style.display = "block";
    selectedTab.classList.add('active');
  }
}

// =============================
// Toast Notifications
// =============================
function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.innerText = message;
  toast.className = `show ${type}`;
  setTimeout(() => {
    toast.className = toast.className.replace("show", "").replace(type, "");
  }, 2000);
}

// =============================
// Copy to Clipboard
// =============================
function copyText(text) {
  navigator.clipboard.writeText(text)
    .then(() => showToast("Copied to clipboard ✅"))
    .catch(() => showToast("Copy failed ❌", "error"));
}

// =============================
// History System
// =============================
function saveHistory(item) {
  let history = JSON.parse(localStorage.getItem("waHistory")) || [];
  history.unshift(item);
  if (history.length > 50) history.pop();
  localStorage.setItem("waHistory", JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  const panel = document.getElementById("historyPanel");
  if (!panel) return;

  const history = JSON.parse(localStorage.getItem("waHistory")) || [];
  panel.innerHTML = "";

  if (history.length === 0) {
    panel.innerHTML = "<p>No history yet.</p>";
    return;
  }

  history.forEach((item, index) => {
    const div = document.createElement("div");
    div.classList.add("history-item");
    div.innerHTML = `
      <p>
        ${index + 1}. <a href="${item}" target="_blank">${item}</a>
        <button class="copy-btn">Copy 📋</button>
      </p>
    `;
    const btn = div.querySelector(".copy-btn");
    btn.addEventListener("click", () => copyText(item));
    panel.appendChild(div);
  });

  if (panel.firstChild) panel.firstChild.scrollIntoView({ behavior: "smooth" });
  if (panel.firstChild) {
    panel.firstChild.classList.add("new-entry");
    setTimeout(() => panel.firstChild.classList.remove("new-entry"), 1500);
  }
}

function clearHistory() {
  localStorage.removeItem("waHistory");
  renderHistory();
  showToast("History cleared ✅", "warning");
}

// =============================
// Dark Mode Toggle
// =============================
function toggleDark() {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
}

// =============================
// All Event Listeners attached after DOM ready
// =============================
window.onload = function () {
  // Default tab
  showTab('messaging');

  // Apply saved theme
  if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
  }

  // Render history
  renderHistory();

  // =============================
  // WhatsApp Form
  // =============================
  const waForm = document.getElementById("waForm");
  if (waForm) {
    waForm.addEventListener("submit", function(e) {
      e.preventDefault();
      generateMessageLink('phone', 'message', 'toolOutput');
    });
  }

  // Other buttons that exist from start can be attached here
  const clearBtn = document.getElementById("clearHistoryBtn");
  if (clearBtn) clearBtn.addEventListener("click", clearHistory);

  const darkBtn = document.getElementById("darkModeBtn");
  if (darkBtn) darkBtn.addEventListener("click", toggleDark);
};