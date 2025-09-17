import { LoginRepository } from "../../domain/repository/LoginRepository";

export class Logout {
  constructor(private repository: LoginRepository) {}

  async run() {
    return this.repository.logout();
  }
}
