describe('Çalışan CRUD E2E', () => {
  let employeeId;

  it('Çalışan sayfası yüklenmeli', () => {
    cy.visit('http://localhost:8080/employees');
    cy.contains('Çalışanlar').should('exist');
  });

  it('Çalışan oluşturma, güncelleme ve silme akışı çalışmalı', () => {
    // POST
    cy.request('POST', 'http://localhost:3000/api/v1/employees', {
      employee: { name: 'Cypress Çalışan', position: 'Test Uzmanı' },
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('id');
      // Handle both response.body.id and response.body.employee.id (defensive)
      employeeId = response.body.id || response.body.employee?.id;
      expect(employeeId).to.exist;
      expect(employeeId).to.be.a('number');
      cy.log('Oluşturulan çalışan ID:', employeeId);
      cy.log('Response body:', JSON.stringify(response.body));

      // PUT
      return cy.request('PUT', `http://localhost:3000/api/v1/employees/${employeeId}`, {
        employee: { name: 'Cypress Güncellendi', position: 'Kıdemli Test Uzmanı' },
      });
    }).then((response) => {
      expect(response.status).to.eq(200);

      // DELETE
      return cy.request('DELETE', `http://localhost:3000/api/v1/employees/${employeeId}`);
    }).then((response) => {
      expect(response.status).to.be.oneOf([200, 204]);
    });
  });
});

