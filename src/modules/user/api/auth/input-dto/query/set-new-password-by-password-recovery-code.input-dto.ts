import { IsNotEmpty, IsString, Length, Matches } from 'class-validator';
import { Trim } from '../../../../../../core/decorators/transformation/trim.transformation-decorator';

/*Валидационный Input DTO для установления нового пароля пользователя по коду восстановления пароля пользователя.*/
export class SetNewPasswordByPasswordRecoveryCodeInputDTO {
  @Length(6, 20, { message: 'Field "password" must be between 6 and 20 characters' })
  @IsNotEmpty({ message: 'Field "password" must not be empty' })
  @IsString({ message: 'Field "password" must be a string' })
  @Trim()
  password: string;

  @Matches(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, { message: 'Field "code" is invalid' })
  @IsNotEmpty({ message: 'Field "code" must not be empty' })
  @IsString({ message: 'Field "code" must be a string' })
  @Trim()
  recoveryCode: string;
}
