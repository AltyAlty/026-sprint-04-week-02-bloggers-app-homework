/*Коды исключений для доменного слоя.*/
export enum DomainExceptionCode {
  NoBasicAuthHeader = 11,
  WrongAuthType = 12,
  InvalidBasicAuthCredentials = 13,
  InvalidLocalAuthCredentials = 14,
  InvalidJwtPayload = 15,
  InvalidJwt = 16,
  NoUserDataInRequest = 17,
  UserNotFoundByWrongParameter = 21,
  CannotConfirmAlreadyConfirmedUserRegistration = 22,
  CannotCreateAlreadyExistedUser = 23,
  InvalidUserRegistrationConfirmationCode = 24,
}

/*Кастомный класс исключений для доменного слоя.*/
export class DomainException extends Error {
  code: DomainExceptionCode;
  message: string;
  field?: string;

  constructor(errorInfo: { code: DomainExceptionCode; message: string; field?: string }) {
    /*Встроенный родительский класс "Error" может принимать текст сообщения об ошибке.*/
    super(errorInfo.message);
    this.code = errorInfo.code;
    this.message = errorInfo.message;
    this.field = errorInfo.field || '';
  }
}
