import { describe, it, expect, vi } from "vitest";
import {
    renderRecipes,
    renderCounter,
} from "../src/render/recipes.render.js";

import { EMPTY_RESULTS_MESSAGE } from "../src/render/messages.render.js";

describe("renderRecipes()", () => {
    const recipe = {
        id: 1,
        name: "Pasta",
        image: "https://example.com/pasta.jpg",
        cuisine: "Italian",
        difficulty: "Easy",
        prepTimeMinutes: 15,
    };

    it("renders recipe cards", () => {
        const container = document.createElement("div");

        renderRecipes(container, [recipe]);

        expect(container.querySelectorAll("article")).toHaveLength(1);
        expect(container.querySelector("h2").textContent).toBe("Pasta");
    });

    it("renders an empty state when there are no recipes", () => {
        const container = document.createElement("div");

        renderRecipes(container, []);

        expect(container.textContent).toContain(EMPTY_RESULTS_MESSAGE);
    });

    it("renders a reset button when a callback is provided", () => {
        const container = document.createElement("div");
        const onResetSearch = vi.fn();

        renderRecipes(container, [], { onResetSearch });

        const button = container.querySelector("button");

        expect(button).not.toBeNull();

        button.click();

        expect(onResetSearch).toHaveBeenCalledOnce();
    });

    it("does not render a reset button without a callback", () => {
        const container = document.createElement("div");

        renderRecipes(container, []);

        expect(container.querySelector("button")).toBeNull();
    });

    it("replaces the previous container content", () => {
        const container = document.createElement("div");
        container.innerHTML = "<p>Old content</p>";

        renderRecipes(container, [recipe]);

        expect(container.textContent).not.toContain("Old content");
        expect(container.querySelector("article")).not.toBeNull();
    });
    it("renders the search results counter", () => {
        const container = document.createElement("div");

        renderCounter(container, {
            visible: 5,
            total: 5,
            isSearch: true,
        });

        expect(container.textContent).toBe("5 recette(s) trouvée(s)");
    });

    it("renders the normal recipes counter", () => {
        const container = document.createElement("div");

        renderCounter(container, {
            visible: 5,
            total: 20,
            isSearch: false,
        });

        expect(container.textContent).toBe(
            "5 recette(s) affichée(s) sur 20"
        );
    });
});
