// site data
const files = [
  {
    id: "amongus",
    name: "Among US",
    desc: "Made By Treacky Modz",
    size: "4.2 MB",
    link: "AmongUS_mod_v25.apk",
    version: "v25.07.1",
    downloads: 3,
    category: "tools"
  },
  {
    id: "zygi",
    name: "ZYGISK FF ESP + CHAMS",
    desc: "Latest stable with ESP & CHAMS",
    size: "1.23 MB",
    link: "Zygiskff_esp_chams.zip",
    version: "v4.0",
    downloads: 12,
    category: "fps"
  },
  {
    id: "injector",
    name: "DARK FF INJECTOR",
    desc: "Latest injector APK",
    size: "2.5 MB",
    link: "injector.apk",
    version: "v2.5",
    downloads: 7,
    category: "tools"
  }
];

const fileContainer = document.getElementById("fileContainer");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");

function createFileCard(f){
  const card = document.createElement("article");
  card.className = "file-card";
  card.dataset.category = f.category || "misc";

  // version badge
  const ver = document.createElement("div");
  ver.className = "version-badge";
  ver.textContent = f.version || "";
  card.appendChild(ver);

  // illustration (faint)
  const ill = document.createElement("div");
  ill.className = "file-illustration";
  ill.innerHTML = "📦";
  card.appendChild(ill);

  // bottom content
  const bottom = document.createElement("div");
  bottom.className = "card-bottom";

  const title = document.createElement("div");
  title.className = "file-title";
  title.textContent = f.name;

  const desc = document.createElement("div");
  desc.className = "file-desc";
  desc.textContent = f.desc + " • " + f.size;

  const metaRow = document.createElement("div");
  metaRow.className = "small-meta";
  metaRow.innerHTML = `<div>by ${f.desc.includes("Made By") ? f.desc.split("Made By")[1].trim() : "Unknown"}</div><div>⤓ ${f.downloads}</div>`;

  const dl = document.createElement("a");
  dl.className = "btn-download";
  dl.href = f.link;
  dl.setAttribute("download", "");
  dl.textContent = "⬇️  Download";

  bottom.appendChild(title);
  bottom.appendChild(desc);
  bottom.appendChild(metaRow);
  bottom.appendChild(dl);

  card.appendChild(bottom);
  return card;
}

function renderFiles(list){
  fileContainer.innerHTML = "";
  if(!list.length){
    const no = document.createElement("div");
    no.style.padding = "40px";
    no.style.textAlign = "center";
    no.style.color = "rgba(255,255,255,0.6)";
    no.textContent = "No results found";
    fileContainer.appendChild(no);
    return;
  }
  list.forEach(f => fileContainer.appendChild(createFileCard(f)));
}

renderFiles(files);

function filterAndRender(){
  const q = searchInput.value.trim().toLowerCase();
  const cat = categorySelect.value;
  const filtered = files.filter(f => {
    const matchesQ = f.name.toLowerCase().includes(q) || f.desc.toLowerCase().includes(q);
    const matchesCat = cat === "all" || f.category === cat;
    return matchesQ && matchesCat;
  });
  renderFiles(filtered);
}

searchInput.addEventListener("input", filterAndRender);
categorySelect.addEventListener("change", filterAndRender);
searchInput.addEventListener("keydown", (e) => {
  if(e.key === "Enter"){
    const first = document.querySelector(".btn-download");
    if(first) first.focus();
  }
});