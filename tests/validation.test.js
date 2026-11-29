import { describe, it, expect } from "vitest";

import {
    validateName,
    validateCuisine,
} from "../src/utils/validation.js";

describe("validateName()", () => {
    it("returns an error when the name is empty", () => {
        expect(validateName("")).toBe(
            "Le nom est obligatoire."
        );
    });

    it("returns an error when the name has fewer than 3 characters", () => {
        expect(validateName("ab")).toBe(
            "Le nom doit contenir entre 3 et 60 caractères."
        );
    });
    it("accepts a name with exactly 3 characters", () => {
        expect(validateName("abc")).toBeNull();
    });
    it("accepts a name with exactly 60 characters", () => {
        const name = "a".repeat(60);

        expect(validateName(name)).toBeNull();
    });
    it("returns an error when the name exceeds 60 characters", () => {
        const name = "a".repeat(61);

        expect(validateName(name)).toBe(
            "Le nom doit contenir entre 3 et 60 caractères."
        );
    });
    it("returns an error when the name contains only spaces", () => {
        expect(validateName("   ")).toBe(
            "Le nom est obligatoire."
        );
    });
    describe("validateCuisine()", () => {
        it("returns an error when cuisine is empty", () => {
            expect(validateCuisine("")).toBe(
                "La cuisine est obligatoire."
            );
        });
    });
    it("returns an error when cuisine contains only spaces", () => {
        expect(validateCuisine("   ")).toBe(
            "La cuisine est obligatoire."
        );
    });
    it("accepts a valid cuisine", () => {
        expect(validateCuisine("Moroccan")).toBeNull();
    });
});
