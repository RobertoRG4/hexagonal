import { Login } from "../Login";

export interface LoginRepository {
  auth(login: Login): Promise<string>;
  logout(): void;
}
