import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { DomainException, DomainExceptionCode } from '../../../../../../core/exceptions/domain/domain.exception';
import { UserLocalAuthContextDTO } from '../../../../../../core/guards/local-auth/dto/user-local-auth-context.dto';

/*Кастомный декоратор для получения из объекта запроса данных о пользователе.*/
export const ExtractUserDataFromRequest = createParamDecorator(
  (data: unknown, context: ExecutionContext): UserLocalAuthContextDTO => {
    /*Получаем объект запроса.*/
    const request: Request = context.switchToHttp().getRequest<Request>();
    /*Получаем данные о пользователе.*/
    const user: UserLocalAuthContextDTO | undefined = request.user as UserLocalAuthContextDTO | undefined;

    /*Если данные о пользователе не были найдены, то выбрасываем исключение "DomainException" с информацией об этом.*/
    if (!user)
      throw new DomainException({
        code: DomainExceptionCode.NoUserDataToExtractInRequest,
        message: 'No user data to extract in request',
        field: 'user',
      });

    /*Если данные о пользователе были найдены, то возвращаем их.*/
    return user;
  }
);
