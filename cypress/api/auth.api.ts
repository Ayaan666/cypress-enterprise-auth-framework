export class AuthApi {
  static login(username: string, password: string) {
    return cy.request({
      method: "POST",
      url: "/api/auth/login",
      body: { username, password },
      failOnStatusCode: false
    });
  }
}
