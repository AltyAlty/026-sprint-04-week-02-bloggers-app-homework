import { IsEmail, IsNotEmpty, IsString, Matches } from 'class-validator';
import { Trim } from '../../../../../../core/decorators/transformation/trim.transformation-decorator';

/*Валидационный Input DTO для повторной отправки письма для подтверждения регистрации пользователя.*/
export class ResendConfirmationEmailInputDTO {
  @IsEmail({}, { message: 'Field "email" is invalid' })
  @Matches(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/, { message: 'Field "email" is invalid' })
  @IsNotEmpty({ message: 'Field "email" must not be empty' })
  @IsString({ message: 'Field "email" must be a string' })
  @Trim()
  email: string;
}
