import { Login } from "../../domain/Login";
import { LoginRepository } from "../../domain/repository/LoginRepository";
import { Password } from "../../domain/types/Password";
import { Username } from "../../domain/types/Username";

export class Auth {
  constructor(private repository: LoginRepository) {}

  async run(username: string, password: string) {
    const login = new Login(new Username(username), new Password(password));
    return this.repository.auth(login);
  }
}
