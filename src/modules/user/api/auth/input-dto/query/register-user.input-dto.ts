import { IsEmail, IsNotEmpty, IsString, Length, Matches } from 'class-validator';
import { Trim } from '../../../../../../core/decorators/transformation/trim.transformation-decorator';

/*Валидационный Input DTO для регистрации пользователя.*/
export class RegisterUserInputDTO {
  @Matches(/^[a-zA-Z0-9_-]*$/, { message: 'Field "login" can only contain letters, numbers, underscores and hyphens' })
  @Length(3, 10, { message: 'Field "login" must be between 3 and 10 characters' })
  @IsNotEmpty({ message: 'Field "login" must not be empty' })
  @IsString({ message: 'Field "login" must be a string' })
  @Trim()
  login: string;

  @Length(6, 20, { message: 'Field "password" must be between 6 and 20 characters' })
  @IsNotEmpty({ message: 'Field "password" must not be empty' })
  @IsString({ message: 'Field "password" must be a string' })
  @Trim()
  password: string;

  @IsEmail({}, { message: 'Field "email" is invalid' })
  @Matches(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/, { message: 'Field "email" is invalid' })
  @IsNotEmpty({ message: 'Field "email" must not be empty' })
  @IsString({ message: 'Field "email" must be a string' })
  @Trim()
  email: string;
}
