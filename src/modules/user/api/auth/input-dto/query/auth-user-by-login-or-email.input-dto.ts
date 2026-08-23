import { IsNotEmpty, IsString, Length } from 'class-validator';
import { Trim } from '../../../../../../core/decorators/transformation/trim.transformation-decorator';
import { IsEmailOrLogin } from '../../decorators/validation/is-email-or-login.validation-decorator';

/*Валидационный Input DTO для аутентификации пользователя по логину или email и паролю.*/
export class AuthUserByLoginOrEmailInputDTO {
  @IsEmailOrLogin()
  @IsNotEmpty({ message: 'Field "loginOrEmail" must not be empty' })
  @IsString({ message: 'Field "loginOrEmail" must be a string' })
  @Trim()
  loginOrEmail: string;

  @Length(6, 20, { message: 'Field "password" must be between 6 and 20 characters' })
  @IsNotEmpty({ message: 'Field "password" must not be empty' })
  @IsString({ message: 'Field "password" must be a string' })
  @Trim()
  password: string;
}
