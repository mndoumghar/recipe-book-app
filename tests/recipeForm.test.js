import { describe, it, expect, vi } from "vitest";
import { createRecipeForm } from "../src/components/recipeForm.js";

describe("createRecipeForm()", () => {
    it("does not submit when required fields are invalid", () => {
        const onSubmit = vi.fn();
        const form = createRecipeForm({ onSubmit });

        document.body.append(form);

        form.dispatchEvent(
            new Event("submit", {
                bubbles: true,
                cancelable: true,
            })
        );

        expect(onSubmit).not.toHaveBeenCalled();

        expect(
            form.querySelector('[role="status"]').textContent
        ).toContain("Corrigez les champs en erreur");

        expect(
            form.querySelector("#recipe-name-error").textContent
        ).toBe("Le nom est obligatoire.");
    });
}); import { describe, it, expect, vi } from "vitest";
import { createRecipeForm } from "../src/components/recipeForm.js";

describe("createRecipeForm()", () => {
    it("does not submit when required fields are invalid", () => {
        const onSubmit = vi.fn();
        const form = createRecipeForm({ onSubmit });

        document.body.append(form);

        form.dispatchEvent(
            new Event("submit", {
                bubbles: true,
                cancelable: true,
            })
        );

        expect(onSubmit).not.toHaveBeenCalled();

        expect(
            form.querySelector('[role="status"]').textContent
        ).toContain("Corrigez les champs en erreur");

        expect(
            form.querySelector("#recipe-name-error").textContent
        ).toBe("Le nom est obligatoire.");
    });
    it("prevents multiple submissions while one is pending", async () => {
        let resolveSubmit;

        const onSubmit = vi.fn(
            () =>
                new Promise((resolve) => {
                    resolveSubmit = resolve;
                })
        );

        const form = createRecipeForm({ onSubmit });
        document.body.append(form);

        form.querySelector("#recipe-name").value = "Chicken Soup";
        form.querySelector("#recipe-cuisine").value = "Moroccan";
        form.querySelector("#recipe-difficulty").value = "Medium";
        form.querySelector("#recipe-prep-time").value = "45";

        const submitButton = form.querySelector('button[type="submit"]');

        const submitEvent = new Event("submit", {
            bubbles: true,
            cancelable: true,
        });

        form.dispatchEvent(submitEvent);
        form.dispatchEvent(submitEvent);

        expect(onSubmit).toHaveBeenCalledOnce();
        expect(submitButton.disabled).toBe(true);

        resolveSubmit();

        await vi.waitFor(() => {
            expect(submitButton.disabled).toBe(false);
        });
    });
});
