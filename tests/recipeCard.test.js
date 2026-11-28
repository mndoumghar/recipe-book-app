import { describe, it, expect } from "vitest";
import { createRecipeCard } from "../src/components/recipeCard.js";

describe("createRecipeCard()", () => {
    const recipe = {
        id: 1,
        name: "Pizza",
        image: "https://example.com/pizza.jpg",
        cuisine: "Italian",
        difficulty: "Easy",
        prepTimeMinutes: 20,
    };

    it("creates a recipe article", () => {
        const card = createRecipeCard(recipe);

        expect(card.tagName).toBe("ARTICLE");
        expect(card.dataset.recipeId).toBe("1");
        expect(card.dataset.recipeName).toBe("Pizza");
    });

    it("displays recipe information", () => {
        const card = createRecipeCard(recipe);

        expect(card.querySelector("h2").textContent).toBe("Pizza");
        expect(card.textContent).toContain("Cuisine : Italian");
        expect(card.textContent).toContain("Difficulté : Easy");
        expect(card.textContent).toContain("Préparation : 20 min");
    });

    it("displays the recipe image", () => {
        const card = createRecipeCard(recipe);
        const image = card.querySelector("img");

        expect(image.getAttribute("src")).toBe(recipe.image);
        expect(image.alt).toBe("Photo de la recette Pizza");
    });

    it("uses placeholder image when recipe image is missing", () => {
        const card = createRecipeCard({
            ...recipe,
            image: null,
        });

        const image = card.querySelector("img");

        expect(image.getAttribute("src")).toBe(
            "/images/recipe-placeholder.svg"
        );
    });


    it("creates a delete button", () => {
        const card = createRecipeCard(recipe);

        const button = card.querySelector(
            '[data-action="delete-recipe"]'
        );
        expect(button).not.toBeNull();
        expect(button.textContent).toBe("Supprimer");
    });

    it("falls back when recipe image fails to load", () => {
        const card = createRecipeCard(recipe);
        const image = card.querySelector("img");
        image.dispatchEvent(new Event("error"));
        expect(image.getAttribute("src")).toBe(
            "/images/recipe-placeholder.svg"
        );
    });
});
