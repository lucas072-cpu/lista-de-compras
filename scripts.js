const form = document.querySelector("#item-form");
const input = document.querySelector("#item-input");
const itemList = document.querySelector("#item-list");
const removeAlert = document.querySelector("#remove-alert");
const alertCloseButton = document.querySelector("#alert-close");

const initialItems = [
  "Pão de forma",
  "Café preto",
  "Suco de laranja",
  "Bolacha",
];

let alertTimeoutId;

function createShoppingItem(name) {
  const item = document.createElement("li");
  item.className = "shopping-item";
  item.innerHTML = `
    <label class="item-label">
      <input class="item-checkbox" type="checkbox" />
      <span class="item-name"></span>
    </label>
    <button class="remove-button" type="button" data-remove-item>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 7h16M10 11v6m4-6v6M5.5 7l1 13h11l1-13M9 7V4h6v3"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  `;
  item.querySelector(".item-name").textContent = name;
  item.querySelector(".remove-button").setAttribute("aria-label", `Remover ${name}`);

  return item;
}

function hideRemovalAlert() {
  window.clearTimeout(alertTimeoutId);
  removeAlert.hidden = true;
}

function showRemovalAlert() {
  window.clearTimeout(alertTimeoutId);
  removeAlert.hidden = false;
  alertTimeoutId = window.setTimeout(hideRemovalAlert, 3500);
}

initialItems.forEach((name) => {
  itemList.append(createShoppingItem(name));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = input.value.trim();

  if (!name) {
    input.setCustomValidity("Digite um item antes de adicionar.");
    input.reportValidity();
    input.setCustomValidity("");
    input.focus();
    return;
  }

  itemList.append(createShoppingItem(name));
  form.reset();
  input.focus();
});

itemList.addEventListener("change", (event) => {
  if (!event.target.matches(".item-checkbox")) {
    return;
  }

  event.target
    .closest(".shopping-item")
    .classList.toggle("is-checked", event.target.checked);
});

itemList.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-item]");

  if (!removeButton) {
    return;
  }

  removeButton.closest(".shopping-item").remove();
  showRemovalAlert();
});

alertCloseButton.addEventListener("click", hideRemovalAlert);
