const API = Cypress.env('API_URL') || 'http://localhost:3000';
const EMPLOYEES_API = `${API}/api/v1/employees`;
const SHIFTS_API = `${API}/api/v1/shifts`;
const ASSIGNMENTS_API = `${API}/api/v1/assignments`;

describe('Atama CRUD E2E', () => {
  let employeeId;
  let shiftId;
  let assignmentId;

  before(function () {
    return cy
      .request('POST', EMPLOYEES_API, {
        employee: { name: 'E2E Tester', position: 'QA' },
      })
      .then((res) => {
        expect(res.status).to.be.oneOf([200, 201]);
        employeeId = Number(res.body.id || res.body.employee?.id);
        expect(employeeId).to.satisfy(Number.isFinite);
      })
      .then(() => cy.wrap(employeeId).as('employeeId'))
      .then(() => {
        return cy.request('POST', SHIFTS_API, {
          shift: {
            name: 'Sabah',
            start_time: '2025-11-07T10:00:00.000Z',
            end_time: '2025-11-07T18:00:00.000Z',
          },
        });
      })
      .then((res) => {
        expect(res.status).to.be.oneOf([200, 201]);
        shiftId = Number(res.body.id || res.body.shift?.id);
        expect(shiftId).to.satisfy(Number.isFinite);
      })
      .then(() => cy.wrap(shiftId).as('shiftId'));
  });

  it('Atama CRUD akışı tamamlanmalı', function () {
    return cy
      .then(() => {
        expect(employeeId).to.satisfy(Number.isFinite);
        expect(shiftId).to.satisfy(Number.isFinite);
      })
      .then(() => {
        return cy.request('POST', ASSIGNMENTS_API, {
          assignment: { employee_id: employeeId, shift_id: shiftId },
        });
      })
      .then((res) => {
        expect(res.status).to.eq(201);
        assignmentId = Number(res.body.id || res.body.assignment?.id);
        expect(assignmentId).to.satisfy(Number.isFinite);
      })
      .then(() => cy.wrap(assignmentId).as('assignmentId'))
      .then(() => {
        return cy.request('GET', `${ASSIGNMENTS_API}/${assignmentId}`);
      })
      .then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body).to.have.property('id', assignmentId);
      })
      .then(() => {
        return cy.request('PUT', `${ASSIGNMENTS_API}/${assignmentId}`, {
          assignment: { employee_id: employeeId, shift_id: shiftId },
        });
      })
      .then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body).to.have.property('id', assignmentId);
      })
      .then(() => {
        return cy.request({
          method: 'DELETE',
          url: `${ASSIGNMENTS_API}/${assignmentId}`,
          failOnStatusCode: false,
        });
      })
      .then((res) => {
        expect([200, 204, 404]).to.include(res.status);
      })
      .then(() => {
        return cy.request({
          method: 'DELETE',
          url: `${ASSIGNMENTS_API}/${assignmentId}`,
          failOnStatusCode: false,
        });
      })
      .then((res) => {
        expect([200, 204, 404]).to.include(res.status);
      });
  });

  after(function () {
    // Null alias'lar için kontrol ekliyoruz, hiçbir yerde return yok.
    cy.then(() => {
      cy.get('@assignmentId', { timeout: 0 }).then((aid) => {
        if (aid) {
          cy.log('Cleaning assignment:', aid);
          cy.request({
            method: 'DELETE',
            url: `${API}/api/v1/assignments/${aid}`,
            failOnStatusCode: false,
          }).then((res) => {
            expect([200, 204, 404]).to.include(res.status);
          });
        }
      });

      cy.get('@shiftId', { timeout: 0 }).then((sid) => {
        if (sid) {
          cy.log('Cleaning shift:', sid);
          cy.request({
            method: 'DELETE',
            url: `${API}/api/v1/shifts/${sid}`,
            failOnStatusCode: false,
          }).then((res) => {
            expect([200, 204, 404]).to.include(res.status);
          });
        }
      });

      cy.get('@employeeId', { timeout: 0 }).then((eid) => {
        if (eid) {
          cy.log('Cleaning employee:', eid);
          cy.request({
            method: 'DELETE',
            url: `${API}/api/v1/employees/${eid}`,
            failOnStatusCode: false,
          }).then((res) => {
            expect([200, 204, 404]).to.include(res.status);
          });
        }
      });
    });
  });
});
