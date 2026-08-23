import { IsNotEmpty, IsString, Matches } from 'class-validator';
import { Trim } from '../../../../../../core/decorators/transformation/trim.transformation-decorator';

/*Валидационный Input DTO для подтверждения регистрации пользователя по коду.*/
export class ConfirmUserByCodeInputDTO {
  @Matches(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, { message: 'Field "code" is invalid' })
  @IsNotEmpty({ message: 'Field "code" must not be empty' })
  @IsString({ message: 'Field "code" must be a string' })
  @Trim()
  code: string;
}
