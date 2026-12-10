const params = new URLSearchParams(window.location.search);
const guest = (params.get("to") || "").trim().slice(0, 60);
const greeting = document.getElementById("guestGreeting");
const message = document.getElementById("guestMessage");
if (guest) {
  greeting.textContent = `Dear ${guest},`;
  message.textContent = `We would be delighted to have you with us, ${guest}, as we celebrate our love and begin our forever. Your presence will make our celebration even more special!`;
  document.title = `For ${guest} | Kartiki & Akash`;
}

const weddingDate = new Date("2027-02-10T18:00:00+05:30").getTime();
function updateCountdown() {
  let diff = weddingDate - Date.now();
  if (diff <= 0) {
    ["days","hours","minutes","seconds"].forEach(id => document.getElementById(id).textContent = "0");
    return;
  }
  const values = {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000)
  };
  Object.entries(values).forEach(([id,value]) => document.getElementById(id).textContent = String(value).padStart(2,"0"));
}
updateCountdown(); setInterval(updateCountdown,1000);

const nameInput = document.getElementById("guestName");
const status = document.getElementById("shareStatus");
let personalUrl = "";
function makeLink() {
  const name = nameInput.value.trim();
  if (!name) { status.textContent = "Please enter a guest name first."; personalUrl = ""; return ""; }
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("to", name);
  personalUrl = url.toString();
  status.textContent = `Personal invitation link ready for ${name}: ${personalUrl}`;
  return personalUrl;
}
document.getElementById("copyLink").addEventListener("click", async () => {
  const link = makeLink(); if (!link) return;
  try {
    await navigator.clipboard.writeText(link);
    showToast("Personal invitation link copied!");
  } catch {
    status.textContent = "Copy is unavailable in this browser. Select and copy the link above.";
  }
});
document.getElementById("whatsapp").addEventListener("click", () => {
  const link = makeLink(); if (!link) return;
  const name = nameInput.value.trim();
  const text = `Dear ${name},\nWith love, Kartiki & Akash invite you to celebrate their wedding!\nHaldi: 8 February 2027 | Mehendi: 9 February 2027 | Wedding: 10 February 2027\nVenue: OPAL\nYour personal invitation: ${link}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
nameInput.addEventListener("input", () => { if (nameInput.value.trim()) makeLink(); });

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text; toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduced) {
  setInterval(() => {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = Math.random() > .5 ? "✿" : "♥";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = (12 + Math.random() * 13) + "px";
    petal.style.setProperty("--drift", (Math.random() * 160 - 80) + "px");
    petal.style.animationDuration = (7 + Math.random() * 6) + "s";
    document.body.appendChild(petal);
    setTimeout(() => petal.remove(), 14000);
  }, 900);
}
