// Персональні дані студента
const studentName = "Тимошенко Вячеслав Вікторович";
const group = "ІН-42/2";
const emoji = "🦊";

// Формує унікальний ідентифікатор сторінки та повертає його.
function generatePageId() {
  const timestamp = new Date().toISOString().replace(/[-:.TZ]/g, "");
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `LAB1-${timestamp}-${randomPart}`;
}

// Відображає ідентифікатор сторінки в інтерфейсі.
function setBadge(id) {
  const element = document.getElementById("pageIdBadge");
  if (element) {
    element.textContent = `PageID: ${id}`;
    element.setAttribute("data-owner", studentName);
  }
}

// Відображає фактичне значення CSS-змінної кольору.
function setAccentPreview() {
  const preview = document.querySelector(".accent-preview");
  const accent = getComputedStyle(document.documentElement)
    .getPropertyValue("--accent")
    .trim();

  if (preview) preview.textContent = accent || "—";
}

// Виводить персональне привітання в консоль браузера.
function helloConsole(id) {
  console.log(`${emoji} Вітаю! Це моя ЛР1. Студент: ${studentName}, група: ${group}. Унікальний ID: ${id}`);
}

// Встановлює поточний рік у футері.
function setCurrentYear() {
  const yearElement = document.getElementById("currentYear");
  if (yearElement) yearElement.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  const pageId = generatePageId();
  setBadge(pageId);
  setAccentPreview();
  setCurrentYear();

  try {
    localStorage.setItem("lab1.pageId", pageId);
  } catch (error) {
    console.warn("Не вдалося зберегти PageID у Local Storage:", error);
  }

  helloConsole(pageId);
});
