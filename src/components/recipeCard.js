import { h, appendChildren } from "vanilla-dom-kit";

export const PLACEHOLDER_IMAGE = `${import.meta.env.BASE_URL}images/recipe-placeholder.svg`;

export function createRecipeCard(recipe) {
  const card = h("article", {
    dataset: {
      recipeId: String(recipe.id ?? ""),
      recipeName: recipe.name ?? "",
    },
    className: [
      "grid grid-cols-1 overflow-hidden rounded-2xl border border-ink/10 bg-page text-ink shadow-sm",
      "transition-all duration-300 hover:border-accent hover:shadow-lg",
      "md:grid-cols-[1.618fr_1fr]",
    ].join(" "),
  });

  appendChildren(card, [
    createImage(recipe),
    createDetails(recipe),
  ]);

  return card;
}

function createImage(recipe) {
  const image = h("img", {
    src: recipe.image || PLACEHOLDER_IMAGE,
    alt: recipe.name
      ? `Photo de la recette ${recipe.name}`
      : "Recette sans photo",
    loading: "lazy",
    decoding: "async",
    className: "h-64 w-full object-cover md:h-full md:min-h-[320px]",
  });

  image.addEventListener(
    "error",
    () => {
      image.src = PLACEHOLDER_IMAGE;
    },
    { once: true }
  );

  return image;
}

function createDetails(recipe) {
  const title = h("h2", {
    text: recipe.name ?? "Recette sans nom",
    className:
      "text-2xl font-bold leading-tight tracking-tight text-ink md:text-3xl",
  });

  const meta = h("div", {
    className: "flex flex-wrap gap-2",
  });

  appendChildren(meta, [
    createBadge(`Cuisine : ${recipe.cuisine ?? "-"}`),
    createBadge(`Difficulté : ${recipe.difficulty ?? "-"}`),
    createBadge(`Préparation : ${recipe.prepTimeMinutes ?? "-"} min`),
  ]);

  const deleteButton = h("button", {
    type: "button",
    dataset: { action: "delete-recipe" },
    text: "Supprimer",
    "aria-label": `Supprimer la recette ${recipe.name ?? ""}`,
    className: [
      "mt-2 self-start rounded-lg border border-red-700/30 px-4 py-2 text-sm font-medium text-red-700",
      "transition-colors hover:bg-red-700 hover:text-page",
      "focus:outline-none focus:ring-2 focus:ring-red-700/40",
      "disabled:cursor-not-allowed disabled:opacity-50",
    ].join(" "),
  });

  return h(
    "div",
    {
      className: "flex flex-col justify-center gap-4 p-5 md:p-8",
    },
    [title, meta, deleteButton]
  );
}

function createBadge(text) {
  return h("p", {
    text,
    className:
      "rounded-full bg-accent/10 px-3 py-2 text-sm font-medium text-accent",
  });
}

