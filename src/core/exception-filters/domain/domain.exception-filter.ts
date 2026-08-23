import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common';
import { HttpArgumentsHost } from '@nestjs/common/interfaces';
import { Response } from 'express';
import { DomainException, DomainExceptionCode } from '../../exceptions/domain/domain.exception';

/*Фильтр исключений "DomainException".*/
@Catch(DomainException)
export class DomainExceptionFilter implements ExceptionFilter {
  catch(exception: DomainException, host: ArgumentsHost): void {
    /*Переключаем на контекст работы с протоколом HTTP.*/
    const ctx: HttpArgumentsHost = host.switchToHttp();
    /*Получаем объект ответа.*/
    const response: Response = ctx.getResponse<Response>();
    /*Формирует код ответа клиенту.*/
    const status: number = this.mapFromDomainExceptionCodeToHttpStatus(exception.code);
    /*Отправляем ответ клиенту.*/
    response.status(status).json({ errorsMessages: [{ message: exception.message, field: exception.field }] });
  }

  /*Маппер для преобразования статусов кодов ответов из формата для доменного слоя в формат для ответов клиенту.*/
  private mapFromDomainExceptionCodeToHttpStatus(code: DomainExceptionCode): number {
    switch (code) {
      case DomainExceptionCode.NoBasicAuthHeader:
      case DomainExceptionCode.WrongAuthType:
      case DomainExceptionCode.InvalidBasicAuthCredentials:
      case DomainExceptionCode.InvalidLocalAuthCredentials:
      case DomainExceptionCode.InvalidJwtPayload:
      case DomainExceptionCode.InvalidJwt:
        return HttpStatus.UNAUTHORIZED;

      case DomainExceptionCode.UserNotFoundByWrongParameter:
      case DomainExceptionCode.CannotConfirmAlreadyConfirmedUserRegistration:
      case DomainExceptionCode.CannotCreateAlreadyExistedUser:
      case DomainExceptionCode.InvalidUserRegistrationConfirmationCode:
        return HttpStatus.BAD_REQUEST;

      default:
        return HttpStatus.I_AM_A_TEAPOT;
    }
  }
}
