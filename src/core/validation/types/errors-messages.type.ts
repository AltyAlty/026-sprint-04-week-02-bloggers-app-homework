import { ApiProperty } from '@nestjs/swagger';

export class ErrorMessageType {
  field: string;
  message: string;
}

/*Тип для формата ошибок, возвращаемых клиенту при валидации входных данных.*/
export type ErrorsMessagesType = ErrorMessageType[];

/*Аналог типа "ErrorMessageType" в виде класса для Swagger-документации.*/
class ErrorMessageSwaggerType {
  @ApiProperty()
  field: string;

  @ApiProperty()
  message: string;
}

/*Тип для формата ошибок для Swagger, возвращаемых клиенту при валидации входных данных.*/
export class ErrorsMessagesSwaggerType {
  @ApiProperty({ type: [ErrorMessageSwaggerType] })
  errorsMessages: ErrorMessageSwaggerType[];
}
