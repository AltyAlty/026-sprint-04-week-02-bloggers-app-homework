import { IsNotEmpty, IsString, Length, Matches } from 'class-validator';
import { Trim } from '../../../../../../core/decorators/transformation/trim.transformation-decorator';
import { USER_VALIDATION_CONSTRAINTS } from '../../../../../../core/validation/constraints/user.validation-constraints';

/*Валидационный Input DTO для установления нового пароля пользователя по коду восстановления пароля пользователя.*/
export class SetNewPasswordByPasswordRecoveryCodeInputDTO {
  @Length(USER_VALIDATION_CONSTRAINTS.PASSWORD.MIN_LENGTH, USER_VALIDATION_CONSTRAINTS.PASSWORD.MAX_LENGTH, {
    message: 'Field "$property" must be between $constraint1 and $constraint2 characters',
  })
  @IsNotEmpty({ message: 'Field "$property" must not be empty' })
  @IsString({ message: 'Field "$property" must be a string' })
  @Trim()
  public password: string;

  @Matches(USER_VALIDATION_CONSTRAINTS.PASSWORD_RECOVERY_CODE.MATCHES, { message: 'Field "$property" is invalid' })
  @IsNotEmpty({ message: 'Field "$property" must not be empty' })
  @IsString({ message: 'Field "$property" must be a string' })
  @Trim()
  public recoveryCode: string;
}
