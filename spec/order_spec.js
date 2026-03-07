import { handleInput, clearInput } from '../Order.js';

describe("Tests all stages of an order", function () {
    beforeEach(function () {
        clearInput();
    });
    it("test hello", function () {
        const aResults = handleInput("hello");
        expect(aResults[0]).toBe("Welcome to Good Bubble Tea!");
    });
    it("test yes", function () {
        handleInput("hello");
        const aResults = handleInput("yes");
        expect(aResults[0]).toBe("Great choice");
    });
    it("test no", function () {
        handleInput("hello");
        const aResults = handleInput("no");
        expect(aResults[0]).toBe("No problem!");
    });
});

