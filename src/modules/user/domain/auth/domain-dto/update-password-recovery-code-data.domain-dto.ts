/*Domain DTO для изменения данных о коде восстановления пароля пользователя.*/
export type UpdatePasswordRecoveryCodeDataDomainDTO = {
  passwordRecoveryCode: string;
  expirationDate: Date;
};
