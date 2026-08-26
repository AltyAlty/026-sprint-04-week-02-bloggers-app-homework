import { ApiProperty } from '@nestjs/swagger';

export class ErrorMessageType {
  public field: string;
  public message: string;
}

/*Тип для формата ошибок, возвращаемых клиенту при валидации входных данных.*/
export type ErrorsMessagesType = ErrorMessageType[];

/*Аналог типа "ErrorMessageType" в виде класса для Swagger-документации.*/
class ErrorMessageSwaggerType {
  @ApiProperty()
  public field: string;

  @ApiProperty()
  public message: string;
}

/*Тип для формата ошибок для Swagger, возвращаемых клиенту при валидации входных данных.*/
export class ErrorsMessagesSwaggerType {
  @ApiProperty({ type: [ErrorMessageSwaggerType] })
  public errorsMessages: ErrorMessageSwaggerType[];
}
