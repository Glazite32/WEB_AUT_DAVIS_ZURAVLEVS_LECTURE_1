import { bauttonPage, buttonPage } from "../../pageObjects/buttonPage";
import { CheckboxPage } from "../../pageObjects/checkboxPage";
import { RadioButton } from "../../pageObjects/RadioButton";
import { TextBoxPage } from "../../pageObjects/textBoxPage";
import { WebTables } from "../../pageObjects/webTables";

describe('DEMOQA', () => {

    context('Text Box test', () => {
        beforeEach(() => {
            TextBoxPage.visit();
        });

        it('text box', () => {
            TextBoxPage.fullNameField.type('John');
            TextBoxPage.emailField.type('john@example.com');
            TextBoxPage.currentAddressField.type('Address A');
            TextBoxPage.permanentAddressField.type('Address B');
            TextBoxPage.submitButton.click();
            TextBoxPage.outputName.should('be.visible');
            TextBoxPage.outputName.should('have.text', 'Name:John');
            TextBoxPage.outputEmail.should('have.text', 'Email:john@example.com');
            TextBoxPage.outputCurrentAddress.should('contain.text', 'Current Address :Address A');
            TextBoxPage.outputPermanentAddress.should('contain.text', 'Permananet Address :Address B');
            
        });

        it('text box with invalid email', () => {
            TextBoxPage.emailField.should('not.have.class', 'field-error');
            TextBoxPage.fullNameField.type('John');
            TextBoxPage.emailField.type('johnexample.com');
            TextBoxPage.currentAddressField.type('Address A');
            TextBoxPage.permanentAddressField.type('Address B');
            TextBoxPage.submitButton.click();
            TextBoxPage.emailField.should('have.class', 'field-error');
        });
    });

    context('Checkbox test', () => {
        beforeEach(() => {
            CheckboxPage.visit();
        });
        it('checkbox', () => {
            CheckboxPage.expandFolder('Home');
            CheckboxPage.expandFolder('Desktop');
            CheckboxPage.selectCheckbox('Notes');
            CheckboxPage.expandFolder('Documents');
            CheckboxPage.expandFolder('Office');
            CheckboxPage.selectCheckbox('Private');
            CheckboxPage.result.should('have.text', 'You have selected :notesprivate');
            CheckboxPage.textSuccess.should('contain.text', 'notesprivate');
        });
        it('checkbox test - Select All', () => {
            CheckboxPage.expandFolder('Home');
            CheckboxPage.expandFolder('Desktop');
            CheckboxPage.expandFolder('Documents');
            CheckboxPage.expandFolder('Office');
            CheckboxPage.selectCheckbox('Home');
            CheckboxPage.textSuccess.should('contain.text', 'home');
            CheckboxPage.textSuccess.should('contain.text', 'desktop');
            CheckboxPage.textSuccess.should('contain.text', 'documents');
            CheckboxPage.textSuccess.should('contain.text', 'downloads');
            CheckboxPage.textSuccess.should('contain.text', 'notes');
            CheckboxPage.textSuccess.should('contain.text', 'commands');
            CheckboxPage.textSuccess.should('contain.text', 'workspace');
            CheckboxPage.textSuccess.should('contain.text', 'office');
            CheckboxPage.textSuccess.should('contain.text', 'wordFile');
            CheckboxPage.textSuccess.should('contain.text', 'excelFile');
            CheckboxPage.textSuccess.should('contain.text', 'react');
            CheckboxPage.textSuccess.should('contain.text', 'angular');
            CheckboxPage.textSuccess.should('contain.text', 'veu');
            CheckboxPage.textSuccess.should('contain.text', 'public');
            CheckboxPage.textSuccess.should('contain.text', 'private');
            CheckboxPage.textSuccess.should('contain.text', 'classified');
            CheckboxPage.textSuccess.should('contain.text', 'general');
        });
    });

    context('Radio Button test', () => {
        beforeEach(() => {
            RadioButton.visit();
        });
        it('radio button', () => {
           //click on yes button
           //validate that we see the message: "you have selected yes"

           //Click on impressive button
           //validate that we see the message: "you have selected impressive"

           //validate that no button is disabled
            RadioButton.yesButton.click();
            RadioButton.textSuccess.should('have.text', 'Yes');
            RadioButton.impressiveButton.click();
            RadioButton.textSuccess.should('have.text', 'Impressive');
            RadioButton.noButton.should('be.disabled');
        });
    });

    context('Button test', () => {
        beforeEach(() => {
            buttonPage.visit();
        });
        it('Button test', () => {
            buttonPage.doubleClickButton.dblclick();
            buttonPage.doubleClickMessage.should('have.text', 'You have done a double click');
            buttonPage.rightClickButton.rightclick();
            buttonPage.rightClickMessage.should('have.text', 'You have done a right click');
            buttonPage.clickMeButton.click();
            buttonPage.dynamicClickMessage.should('have.text', 'You have done a dynamic click');    
        });
    });
    context('Web Table test', () => {
        beforeEach(() => {
            WebTables.visit();
        });
        it('Web Table test - Add', () => {
            
            WebTables.addButton.click();
            
            WebTables.firstNameInput.type('John');
            // //set last name
            WebTables.lastNameInput.type('Doe');
            // //set email
            WebTables.emailInput.type('john.doe@example.com');
            // //set age
            WebTables.ageInput.type('30');
            // //set salary
            WebTables.salaryInput.type('50000');
            // //set department
            WebTables.departmentInput.type('IT');
            //click on submit button
            WebTables.submitButton.click();

            //validate with email
            WebTables.searchBox.type('john.doe@example.com');
            WebTables.tableRows.should('have.length', 1);
        });
    });
});
