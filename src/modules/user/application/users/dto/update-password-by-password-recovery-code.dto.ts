/*DTO для установления нового пароля пользователя по коду восстановления пароля пользователя.*/
export class UpdatePasswordByPasswordRecoveryCodeDTO {
  password: string;
  recoveryCode: string;
}
