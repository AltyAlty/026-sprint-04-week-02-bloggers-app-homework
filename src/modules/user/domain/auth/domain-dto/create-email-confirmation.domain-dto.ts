/*Domain DTO для создания данных о подтверждении регистрации пользователя.*/
export type CreateEmailConfirmationDomainDTO = {
  userId: string;
  confirmationCode: string;
  expirationDate: Date;
};
