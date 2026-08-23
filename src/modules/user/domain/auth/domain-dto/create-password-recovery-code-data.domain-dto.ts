/*Domain DTO для создания данных о коде восстановления пароля пользователя.*/
export type CreatePasswordRecoveryCodeDataDomainDTO = {
  userId: string;
  passwordRecoveryCode: string;
  expirationDate: Date;
};
