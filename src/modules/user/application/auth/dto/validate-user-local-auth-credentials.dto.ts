/*DTO для валидации учетных данных пользователя при аутентификации по логину или email и паролю.*/
export class ValidateUserLocalAuthCredentialsDTO {
  loginOrEmail: string;
  password: string;
}
