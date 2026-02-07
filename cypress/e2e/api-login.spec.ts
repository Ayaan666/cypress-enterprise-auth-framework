describe("Enterprise API Authentication", () => {
  beforeEach(() => {
    cy.intercept("POST", "/api/auth/login", (req) => {
      const { username, password } = req.body;

      if (username === "test_user" && password === "Password123") {
        req.reply({
          statusCode: 200,
          body: { token: "fake-jwt-token-123" }
        });
      } else {
        req.reply({
          statusCode: 401,
          body: { message: "Invalid credentials" }
        });
      }
    });
  });

  it("should return token for valid credentials", () => {
    cy.request({
      method: "POST",
      url: "/api/auth/login",
      body: { username: "test_user", password: "Password123" },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("token");
    });
  });

  it("should reject invalid credentials", () => {
    cy.request({
      method: "POST",
      url: "/api/auth/login",
      body: { username: "wrong", password: "wrong" },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(401);
    });
  });
});
