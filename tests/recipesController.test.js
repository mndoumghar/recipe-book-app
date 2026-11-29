import {
    describe,
    it,
    expect,
    vi,
    beforeEach,
    afterEach,
} from "vitest";

import {
    getRecipes,
    deleteRecipe,
} from "../src/api/recipes.api.js";

import { initRecipesFeature } from "../src/features/recipes/recipes.controller.js";

vi.mock("../src/api/recipes.api.js", () => ({
    getRecipes: vi.fn(),
    searchRecipes: vi.fn(),
    addRecipe: vi.fn(),
    deleteRecipe: vi.fn(),
}));

const recipe = {
    id: 1,
    name: "Pasta",
    image: "https://example.com/pasta.jpg",
    cuisine: "Italian",
    difficulty: "Easy",
    prepTimeMinutes: 15,
};

function createElements() {
    document.body.innerHTML = `
        <input id="search-input">
        <button id="clear-search-button"></button>
        <p id="message"></p>
        <p id="recipes-counter"></p>
        <div id="recipes-container"></div>
        <nav id="pagination-container"></nav>
    `;

    return {
        recipesContainer: document.querySelector("#recipes-container"),
        counterEl: document.querySelector("#recipes-counter"),
        messageEl: document.querySelector("#message"),
        searchInput: document.querySelector("#search-input"),
        clearSearchButton: document.querySelector("#clear-search-button"),
        paginationContainer: document.querySelector("#pagination-container"),
    };
}

beforeEach(() => {
    vi.resetAllMocks();
    document.body.innerHTML = "";
});

afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = "";
});

describe("Delete recipe", () => {
    it("does not call DELETE when the user cancels confirmation", async () => {
        getRecipes.mockResolvedValue({
            recipes: [recipe],
            total: 1,
        });

        const confirmSpy = vi
            .spyOn(window, "confirm")
            .mockReturnValue(false);

        const elements = createElements();

        initRecipesFeature(elements);

        await vi.waitFor(() => {
            expect(
                elements.recipesContainer.querySelector("article")
            ).not.toBeNull();
        });

        const deleteButton = elements.recipesContainer.querySelector(
            '[data-action="delete-recipe"]'
        );

        deleteButton.click();

        expect(confirmSpy).toHaveBeenCalledOnce();
        expect(deleteRecipe).not.toHaveBeenCalled();
    });
    it("deletes the selected recipe and updates the counter", async () => {
        const secondRecipe = {
            ...recipe,
            id: 2,
            name: "Salad",
        };

        getRecipes.mockResolvedValue({
            recipes: [recipe, secondRecipe],
            total: 2,
        });

        deleteRecipe.mockResolvedValue({
            ...recipe,
        });

        vi.spyOn(window, "confirm").mockReturnValue(true);

        const elements = createElements();

        initRecipesFeature(elements);

        await vi.waitFor(() => {
            expect(
                elements.recipesContainer.querySelectorAll("article")
            ).toHaveLength(2);
        });

        const deleteButton = elements.recipesContainer.querySelector(
            '[data-recipe-id="1"] [data-action="delete-recipe"]'
        );

        deleteButton.click();

        await vi.waitFor(() => {
            expect(
                elements.recipesContainer.querySelector(
                    '[data-recipe-id="1"]'
                )
            ).toBeNull();
        });

        expect(deleteRecipe).toHaveBeenCalledWith("1");

        expect(
            elements.recipesContainer.querySelector('[data-recipe-id="2"]')
        ).not.toBeNull();

        expect(elements.counterEl.textContent).toBe(
            "1 recette(s) affichée(s) sur 1"
        );

        expect(elements.messageEl.textContent).toBe(
            "Recette supprimée pour cette session."
        );
    });
    it("keeps the recipe and restores the delete button when deletion fails", async () => {
        getRecipes.mockResolvedValue({
            recipes: [recipe],
            total: 1,
        });

        deleteRecipe.mockRejectedValue(new Error("Network error"));

        vi.spyOn(window, "confirm").mockReturnValue(true);
        vi.spyOn(console, "error").mockImplementation(() => { });

        const elements = createElements();

        initRecipesFeature(elements);

        await vi.waitFor(() => {
            expect(
                elements.recipesContainer.querySelector("article")
            ).not.toBeNull();
        });

        const deleteButton = elements.recipesContainer.querySelector(
            '[data-action="delete-recipe"]'
        );

        const originalLabel = deleteButton.textContent;

        deleteButton.click();

        await vi.waitFor(() => {
            expect(deleteButton.disabled).toBe(false);
        });

        expect(deleteRecipe).toHaveBeenCalledWith("1");

        expect(
            elements.recipesContainer.querySelector('[data-recipe-id="1"]')
        ).not.toBeNull();

        expect(deleteButton.textContent).toBe(originalLabel);

        expect(elements.messageEl.textContent.trim()).not.toBe("");

        expect(elements.counterEl.textContent).toBe(
            "1 recette(s) affichée(s) sur 1"
        );
    });
});
