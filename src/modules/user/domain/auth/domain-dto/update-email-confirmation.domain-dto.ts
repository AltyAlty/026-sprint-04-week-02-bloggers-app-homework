/*Domain DTO для изменения данных о подтверждении регистрации пользователя.*/
export type UpdateEmailConfirmationDomainDTO = {
  confirmationCode: string;
  expirationDate: Date;
};
