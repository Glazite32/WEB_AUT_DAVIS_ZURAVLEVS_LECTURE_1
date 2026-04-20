import { BasePage } from "./basePage";

export class buttonPage extends BasePage {
    static get url() {
        return '/buttons';
    }

    static get doubleClickButton() {
        return cy.get('#doubleClickBtn');
    }
    static get rightClickButton() {
        return cy.get('#rightClickBtn');
    }

    static get clickMeButton() {
        return cy.contains('button', /^Click Me$/);
    }

    static get doubleClickMessage() {
        return cy.get('#doubleClickMessage');
    }

    static get rightClickMessage() {
        return cy.get('#rightClickMessage');
    }

    static get dynamicClickMessage() {
        return cy.get('#dynamicClickMessage');
    }
}