import { Login } from "../domain/Login";
import { LoginRepository } from "../domain/repository/LoginRepository";

export class BackendLoginRepository implements LoginRepository {
  auth(login: Login): Promise<string> {
    throw new Error("Method not implemented.");
  }

  logout(): void {
    throw new Error("Method not implemented.");
  }
}
