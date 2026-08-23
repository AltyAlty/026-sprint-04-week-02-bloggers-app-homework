import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { DeleteResult } from 'mongoose';
import { EmailConfirmationDocumentType } from '../../domain/auth/document-types/email-confirmation.document-type';
import { PasswordRecoveryCodeDataDocumentType } from '../../domain/auth/document-types/password-recovery-code-data.document-type';
import { EmailConfirmation } from '../../domain/auth/email-confirmation.entity';
import type { EmailConfirmationModelType } from '../../domain/auth/model-types/email-confirmation.model-type';
import type { PasswordRecoveryCodeDataModelType } from '../../domain/auth/model-types/password-recovery-code-data.model-type';
import { PasswordRecoveryCodeData } from '../../domain/auth/password-recovery-code-data.entity';

/*Репозиторий для работы с аутентификацией и авторизацией в БД.*/
@Injectable()
export class AuthRepository {
  constructor(
    @InjectModel(EmailConfirmation.name) private readonly EmailConfirmationModel: EmailConfirmationModelType,
    @InjectModel(PasswordRecoveryCodeData.name)
    private readonly PasswordRecoveryCodeDataModel: PasswordRecoveryCodeDataModelType
  ) {}

  /*Метод для сохранения данных о подтверждении регистрации пользователя в БД.*/
  public async saveEmailConfirmation(emailConfirmation: EmailConfirmationDocumentType): Promise<void> {
    await emailConfirmation.save();
  }

  /*Метод для сохранения данных о коде восстановления пароля пользователя в БД.*/
  public async savePasswordRecoveryCodeData(
    passwordRecoveryCodeData: PasswordRecoveryCodeDataDocumentType
  ): Promise<void> {
    await passwordRecoveryCodeData.save();
  }

  /*Метод для поиска данных о подтверждении регистрации пользователя по ID пользователя в БД.*/
  public async findEmailConfirmationByUserId(userId: string): Promise<EmailConfirmationDocumentType | null> {
    /*Просим модель "EmailConfirmationModel" найти данные о подтверждении регистрации пользователя по ID пользователя в
    БД.*/
    return await this.EmailConfirmationModel.findOne({ userId });
  }

  /*Метод для поиска данных о подтверждении регистрации пользователя по коду подтверждения регистрации пользователя в
  БД.*/
  public async findEmailConfirmationByCode(confirmationCode: string): Promise<EmailConfirmationDocumentType | null> {
    /*Просим модель "EmailConfirmationModel" найти данные о подтверждении регистрации пользователя по коду подтверждения
    регистрации пользователя в БД.*/
    return await this.EmailConfirmationModel.findOne({ confirmationCode });
  }

  /*Метод для поиска данных о коде восстановления пароля пользователя по ID пользователя в БД.*/
  public async findRecoveryPasswordCodeDataByUserId(
    userId: string
  ): Promise<PasswordRecoveryCodeDataDocumentType | null> {
    /*Просим модель "PasswordRecoveryCodeDataModel" найти данные о коде восстановления пароля пользователя по ID
    пользователя в БД.*/
    return await this.PasswordRecoveryCodeDataModel.findOne({ userId });
  }

  /*Метод для поиска данных о коде восстановления пароля пользователя по коду восстановления пароля пользователя в БД.*/
  public async findRecoveryPasswordCodeDataByPasswordRecoveryCode(
    passwordRecoveryCode: string
  ): Promise<PasswordRecoveryCodeDataDocumentType | null> {
    /*Просим модель "PasswordRecoveryCodeDataModel" найти данные о коде восстановления пароля пользователя по коду
    восстановления пароля пользователя в БД.*/
    return await this.PasswordRecoveryCodeDataModel.findOne({ passwordRecoveryCode });
  }

  /*Метод для удаления всех данных о подтверждении регистрации пользователя по ID пользователя в БД.*/
  public async deleteAllEmailConfirmationsByUserId(userId: string): Promise<boolean> {
    /*Просим модель "EmailConfirmationModel" удалить все данные о подтверждении регистрации пользователя по ID
    пользователя в БД.*/
    const result: DeleteResult = await this.EmailConfirmationModel.deleteMany({ userId });
    /*Возращаем статус операции по удалению всех данных о подтверждении регистрации пользователя по ID пользователя в
    БД.*/
    return result.deletedCount > 0;
  }

  /*Метод для удаления данных о всех кодах восстановления пароля пользователя по ID пользователя в БД.*/
  public async deleteAllRecoveryCodesDataByUserId(userId: string): Promise<boolean> {
    /*Просим модель "PasswordRecoveryCodeDataModel" удалить данные о всех кодах восстановления пароля пользователя по ID
    пользователя в БД.*/
    const result: DeleteResult = await this.PasswordRecoveryCodeDataModel.deleteMany({ userId });
    /*Возращаем статус операции по удалению всех данных о всех кодах восстановления пароля пользователя по ID
    пользователя в БД.*/
    return result.deletedCount > 0;
  }
}
