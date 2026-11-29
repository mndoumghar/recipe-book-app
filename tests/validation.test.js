import { describe, it, expect } from "vitest";

import {
    validateName,
    validateCuisine,
    validateDifficulty,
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
});

describe("validateCuisine()", () => {
    it("returns an error when cuisine is empty", () => {
        expect(validateCuisine("")).toBe(
            "La cuisine est obligatoire."
        );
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

describe("validateDifficulty()", () => {
    it("returns an error when difficulty is empty", () => {
        expect(validateDifficulty("")).toBe(
            "Choisissez une difficulté parmi les valeurs proposées."
        );
    });
    it("accepts Easy as a valid difficulty", () => {
        expect(validateDifficulty("Easy")).toBeNull();
    });
    it("accepts Medium as a valid difficulty", () => {
        expect(validateDifficulty("Medium")).toBeNull();
    });
    it("accepts Hard as a valid difficulty", () => {
        expect(validateDifficulty("Hard")).toBeNull();
    });
    it("returns an error when difficulty is invalid", () => {
        expect(validateDifficulty("Advanced")).toBe(
            "Choisissez une difficulté parmi les valeurs proposées."
        );
    });
    it("returns an error when difficulty is null", () => {
        expect(validateDifficulty(null)).toBe(
            "Choisissez une difficulté parmi les valeurs proposées."
        );
    });
});

