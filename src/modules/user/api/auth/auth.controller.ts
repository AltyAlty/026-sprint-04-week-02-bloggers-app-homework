import { Body, Controller, Get, HttpCode, HttpStatus, Post, UseGuards } from '@nestjs/common';
import { AuthService } from '../../application/auth/auth.service';
import { UsersService } from '../../application/users/users.service';
import { AuthQueryService } from '../../application/auth/auth.query-service';
import { AuthUserByLoginOrEmailInputDTO } from './input-dto/query/auth-user-by-login-or-email.input-dto';
import { ConfirmUserByCodeInputDTO } from './input-dto/query/confirm-user-by-code.input-dto';
import { RegisterUserInputDTO } from './input-dto/query/register-user.input-dto';
import { ResendConfirmationEmailInputDTO } from './input-dto/query/resend-confirmation-email.input-dto';
import { SendPasswordRecoveryCodeInputDTO } from './input-dto/query/send-password-recovery-code.input-dto';
import { SetNewPasswordByPasswordRecoveryCodeInputDTO } from './input-dto/query/set-new-password-by-password-recovery-code.input-dto';
import { AuthUserByLoginOrEmailOutputDTO } from './output-dto/auth-user-by-login-or-email.output-dto';
import { GetAuthUserDataByAccessTokenOutputDTO } from './output-dto/get-auth-user-data-by-access-token.output-dto';
import { UserJwtAuthContextDTO } from '../../../../core/guards/jwt/dto/user-jwt-auth-context.dto';
import { JwtAuthGuard } from '../../../../core/guards/jwt/jwt-auth.guard';
import { UserLocalAuthContextDTO } from '../../../../core/guards/local/dto/user-local-auth-context.dto';
import { LocalAuthGuard } from '../../../../core/guards/local/local-auth.guard';
import { SETTINGS } from '../../../../core/settings/settings';
import { ExtractUserDataFromRequest } from './decorators/param-extraction/extract-user-data-from-request.param-decorator';

/*Контроллер для работы с аутентификацией и авторизацией.*/
@Controller(SETTINGS.AUTH_PREFIX)
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
    private readonly authQueryService: AuthQueryService
  ) {}

  /*001. POST-запрос по регистрации пользователя.*/
  @Post(SETTINGS.REGISTER_USER_PATH)
  @HttpCode(HttpStatus.NO_CONTENT)
  public async registerUser(@Body() body: RegisterUserInputDTO): Promise<void> {
    /*Просим сервис "AuthService" зарегистрировать пользователя.*/
    await this.authService.registerUser(body);
  }

  /*002. POST-запрос по повторной отправке письма для подтверждения регистрации пользователя.*/
  @Post(SETTINGS.RESEND_CONFIRMATION_EMAIL_PATH)
  @HttpCode(HttpStatus.NO_CONTENT)
  public async resendConfirmationEmail(@Body() body: ResendConfirmationEmailInputDTO): Promise<void> {
    /*Просим сервис "AuthService" повторно отправить письмо для подтверждения регистрации пользователя.*/
    await this.authService.resendConfirmationEmail(body);
  }

  /*003. POST-запрос по подтверждению регистрации пользователя по коду подтверждения регистрации пользователя.*/
  @Post(SETTINGS.CONFIRM_USER_BY_CODE_PATH)
  @HttpCode(HttpStatus.NO_CONTENT)
  public async confirmUserByCode(@Body() body: ConfirmUserByCodeInputDTO): Promise<void> {
    /*Просим сервис "UsersService" подтвердить регистрацию пользователя по коду подтверждения регистрации
    пользователя.*/
    await this.usersService.confirmByCode(body);
  }

  /*004. POST-запрос по отправке письма с кодом восстановления пароля пользователя.*/
  @Post(SETTINGS.SEND_PASSWORD_RECOVERY_CODE_PATH)
  @HttpCode(HttpStatus.NO_CONTENT)
  public async sendPasswordRecoveryCode(@Body() body: SendPasswordRecoveryCodeInputDTO): Promise<void> {
    /*Просим сервис "AuthService" отправить письмо с кодом восстановления пароля пользователя.*/
    await this.authService.sendPasswordRecoveryCode(body);
  }

  /*005. POST-запрос по установлению нового пароля пользователя по коду восстановления пароля пользователя.*/
  @Post(SETTINGS.SET_NEW_PASSWORD_BY_PASSWORD_RECOVERY_CODE_PATH)
  @HttpCode(HttpStatus.NO_CONTENT)
  public async setNewPasswordByPasswordRecoveryCode(
    @Body() body: SetNewPasswordByPasswordRecoveryCodeInputDTO
  ): Promise<void> {
    /*Просим сервис "UsersService" установить новый пароль пользователя по коду восстановления пароля пользователя.*/
    await this.usersService.updatePasswordByPasswordRecoveryCode(body);
  }

  /*006. POST-запрос по аутентификации пользователя по логину или email и паролю.*/
  @Post(SETTINGS.AUTH_USER_BY_LOGIN_OR_EMAIL_PATH)
  @HttpCode(HttpStatus.OK)
  /*Подключаем гард для аутентификации по логину и паролю.*/
  @UseGuards(LocalAuthGuard)
  public async authUserByLoginOrEmail(
    @Body() body: AuthUserByLoginOrEmailInputDTO,
    @ExtractUserDataFromRequest() user: UserLocalAuthContextDTO
  ): Promise<AuthUserByLoginOrEmailOutputDTO> {
    /*Просим сервис "AuthService" создать токены для пользователя.*/
    return await this.authService.createUserTokensData(user);
  }

  /*007. GET-запрос по получению данных пользователя по AT.*/
  @Get(SETTINGS.GET_USER_DATA_BY_ACCESS_TOKEN_PATH)
  @HttpCode(HttpStatus.OK)
  /*Подключаем гард для авторизации по JWT.*/
  @UseGuards(JwtAuthGuard)
  public async getAuthUserDataByAccessToken(
    @ExtractUserDataFromRequest() user: UserJwtAuthContextDTO
  ): Promise<GetAuthUserDataByAccessTokenOutputDTO> {
    /*Просим сервис "AuthQueryService" найти данные о пользователе по ID пользователя при предоставлении AT.*/
    return await this.authQueryService.getAuthUserDataByUserId(user);
  }
}
