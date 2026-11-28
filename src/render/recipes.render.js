import {
  h,
  appendChildren,
  setChildren,
} from "vanilla-dom-kit";

import { createRecipeCard } from "../components/recipeCard.js";
import { EMPTY_RESULTS_MESSAGE } from "./messages.render.js";

export function renderRecipes(container, recipes, { onResetSearch } = {}) {
  const hasRecipes = Array.isArray(recipes) && recipes.length > 0;

  const children = hasRecipes
    ? recipes.map(createRecipeCard)
    : [createEmptyState(onResetSearch)];

  setChildren(container, children);
}

function createEmptyState(onResetSearch) {
  const wrapper = h("div", {
    className:
      "col-span-full flex flex-col items-center gap-4 py-12 text-center text-ink",
  });

  const message = h("p", {
    text: EMPTY_RESULTS_MESSAGE,
    className: "text-lg font-medium",
  });

  const children = [message];

  if (onResetSearch) {
    const resetButton = h("button", {
      type: "button",
      text: "Revoir toutes les recettes",
      className:
        "rounded-lg bg-accent px-4 py-2 font-medium text-page transition-colors hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-accent/40",
    });

    resetButton.addEventListener("click", onResetSearch);
    children.push(resetButton);
  }

  appendChildren(wrapper, children);

  return wrapper;
}

export function renderCounter(container, { visible, total, isSearch }) {
  container.setAttribute("role", "status");
  container.setAttribute("aria-live", "polite");
  container.className = "text-sm font-medium text-ink/80";

  const message = isSearch
    ? `${total} recette(s) trouvée(s)`
    : `${visible} recette(s) affichée(s) sur ${total}`;

  setChildren(container, [message]);
}
