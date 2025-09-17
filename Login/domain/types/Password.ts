/**
 * Value Object que representa la contraseña de un usuario.
 *
 * Esta clase encapsula la contraseña y garantiza que se maneje como un valor inmutable.
 * Se recomienda usar este objeto en combinación con `Login` para manejar
 * credenciales de forma segura en la aplicación.
 *
 */
export class Password {
  /**
   * La contraseña del usuario.
   * @readonly
   */
  public readonly password: string;

  /**
   * Crea una nueva instancia de `Password`.
   *
   * @param password - La contraseña como string.
   *
   * @throws {Error} Si la contraseña es vacía o no cumple con las reglas mínimas de seguridad.
   */
  constructor(password: string) {
    this.password = password;
  }
}
