/// <reference types="cypress" />

// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to log API errors
       * @example cy.logApiError(response)
       */
      logApiError(response: Cypress.Response<any>): Chainable<void>
    }
  }
}

Cypress.Commands.add('logApiError', (response: Cypress.Response<any>) => {
  if (response.status >= 400) {
    console.error('API Error Response:', {
      status: response.status,
      statusText: response.statusText,
      body: response.body,
      headers: response.headers
    });
  }
});

export {};

