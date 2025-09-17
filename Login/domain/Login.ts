import { Password } from "./types/Password";
import { Username } from "./types/Username";

/**
 * Value Object que representa las credenciales de inicio de sesión de un usuario.
 *
 * Esta clase encapsula el `username` y la `password` como objetos inmutables.
 * Se utiliza para pasar información de login de forma segura dentro de la aplicación o
 * hacia los casos de uso. Garantiza que los datos de autenticación se mantengan consistentes
 * y protegidos durante todo el flujo de la aplicación.
 *
 *
 * @see Username
 * @see Password
 */
export class Login {
  /**
   * El nombre de usuario del usuario.
   * @readonly
   */
  public readonly username: Username;

  /**
   * La contraseña del usuario.
   * @readonly
   */
  public readonly password: Password;

  /**
   * Crea una nueva instancia de `Login`.
   *
   * @param username - El nombre de usuario, encapsulado en el Value Object `Username`.
   * @param password - La contraseña del usuario, encapsulada en el Value Object `Password`.
   *
   */
  constructor(username: Username, password: Password) {
    this.username = username;
    this.password = password;
  }
}
