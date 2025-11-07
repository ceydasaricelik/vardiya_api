const API = Cypress.env('API_URL') || 'http://localhost:3000';
const SHIFTS_API = `${API}/api/v1/shifts`;

const toHHmm = (value) => {
  if (!value) {
    return value;
  }

  if (/^\d{2}:\d{2}$/.test(value)) {
    return value;
  }

  const date = new Date(value);
  if (!Number.isNaN(date.getTime())) {
    return date.toISOString().substring(11, 16);
  }

  try {
    return value.substring(11, 16);
  } catch {
    return value;
  }
};

describe('Vardiya CRUD E2E', () => {
  let shiftId;

  it('Vardiya sayfası yüklenmeli', () => {
    cy.visit('http://localhost:8080/shifts');
    return cy.contains('Vardiyalar').should('exist');
  });

  it('Vardiya CRUD akışı tamamlanmalı', () => {
    const createPayload = {
      name: 'Sabah',
      start_time: '2025-11-07T10:00:00.000Z',
      end_time: '2025-11-07T18:00:00.000Z',
    };

    const updatePayload = {
      name: 'Güncelleme',
      start_time: '2025-11-07T11:00:00.000Z',
      end_time: '2025-11-07T19:00:00.000Z',
    };

    return cy
      .request('POST', SHIFTS_API, {
        shift: createPayload,
      })
      .then((res) => {
        expect(res.status).to.eq(201);
        shiftId = Number(res.body.id || res.body.shift?.id);
        expect(shiftId).to.satisfy(Number.isFinite);
        expect(toHHmm(res.body.start_time)).to.equal(toHHmm(createPayload.start_time));
        expect(toHHmm(res.body.end_time)).to.equal(toHHmm(createPayload.end_time));
      })
      .then(() => {
        return cy.request('PUT', `${SHIFTS_API}/${shiftId}`, {
          shift: updatePayload,
        });
      })
      .then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body).to.have.property('id', shiftId);
        // ISO format dönerse sadece saat kısmını karşılaştır
        const toHHmm = (val) => (val.length > 5 ? val.substring(11, 16) : val);
        expect(toHHmm(res.body.start_time)).to.eq(toHHmm(updatePayload.start_time));
        expect(toHHmm(res.body.end_time)).to.eq(toHHmm(updatePayload.end_time));
      })
      .then(() => {
        return cy.request({
          method: 'DELETE',
          url: `${SHIFTS_API}/${shiftId}`,
          failOnStatusCode: false,
        });
      })
      .then((res) => {
        expect([200, 204, 404]).to.include(res.status);
      })
      .then(() => {
        return cy.request({
          method: 'DELETE',
          url: `${SHIFTS_API}/${shiftId}`,
          failOnStatusCode: false,
        });
      })
      .then((res) => {
        expect([200, 204, 404]).to.include(res.status);
      });
  });
});
