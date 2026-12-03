// Telefone/WhatsApp configurável no fechamento (referência local: 11 5061-4779)
const DONA_BELLA_WA = "551150614779";

const state = {
  size: "Grande (8 fatias)",
  split: "meio",
  crust: "Tradicional"
};

document.addEventListener("DOMContentLoaded", () => {
  initMenu();
  initPizzaBuilder();
});

function initMenu() {
  const btn = document.getElementById("menuToggle");
  const nav = document.getElementById("mobileNav");
  if (!btn || !nav) return;
  const setOpen = (o) => {
    btn.setAttribute("aria-expanded", String(o));
    nav.setAttribute("aria-hidden", String(!o));
    nav.classList.toggle("is-open", o);
  };
  btn.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
}

function initPizzaBuilder() {
  const f1 = document.getElementById("flavor1");
  const f2 = document.getElementById("flavor2");
  const f2Block = document.getElementById("flavor2Block");

  const bindChips = (containerId, key, attr = "val") => {
    const group = document.getElementById(containerId);
    if (!group) return;
    group.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        group.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
        state[key] = chip.dataset[attr];
        updateSummary();
      });
    });
  };

  bindChips("sizeGroup", "size", "val");
  bindChips("splitGroup", "split", "split");
  bindChips("crustGroup", "crust", "val");

  f1?.addEventListener("change", updateSummary);
  f2?.addEventListener("change", updateSummary);

  function updateSummary() {
    const isHalf = state.split === "meio";
    if (f2Block) f2Block.style.display = isHalf ? "block" : "none";
    document.getElementById("sumF2Row").style.display = isHalf ? "list-item" : "none";

    document.getElementById("summaryHeadline").textContent =
      `Pizza ${state.size.split(" ")[0]} · ${isHalf ? "Meio a Meio" : "Inteira"}`;
    document.getElementById("sumF1").textContent = f1.value;
    document.getElementById("sumF2").textContent = f2.value;
    document.getElementById("sumCrust").textContent = state.crust;
  }

  updateSummary();

  document.getElementById("orderPizzaBtn")?.addEventListener("click", () => {
    const name = document.getElementById("pizzaName").value.trim() || "Cliente";
    const mode = document.getElementById("pizzaMode").value;
    const extra = document.getElementById("pizzaDrink").value.trim();
    const isHalf = state.split === "meio";

    const lines = [
      "Olá Pizzaria Dona Bella! Montei minha pizza pelo site:",
      "",
      `*Cliente:* ${name}`,
      `*Modalidade:* ${mode}`,
      `*Tamanho:* ${state.size}`,
      isHalf ? `*Sabor 1 (Metade):* ${f1.value}` : `*Sabor (Inteira):* ${f1.value}`
    ];
    if (isHalf) lines.push(`*Sabor 2 (Metade):* ${f2.value}`);
    lines.push(`*Borda:* ${state.crust}`);
    if (extra) lines.push(`*Adicionais / Bebida:* ${extra}`);
    lines.push("", "Pode me passar o valor total e a previsão de entrega?");

    window.open(
      `https://wa.me/${DONA_BELLA_WA}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
  });
}
