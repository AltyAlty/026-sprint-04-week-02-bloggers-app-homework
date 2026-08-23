import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { SETTINGS } from '../../../../core/settings/settings';
import { PasswordRecoveryCodeDataDocumentType } from './document-types/password-recovery-code-data.document-type';
import { CreatePasswordRecoveryCodeDataDomainDTO } from './domain-dto/create-password-recovery-code-data.domain-dto';
import { UpdatePasswordRecoveryCodeDataDomainDTO } from './domain-dto/update-password-recovery-code-data.domain-dto';

/*Класс для сущности данных о коде восстановления пароля пользователя.*/
@Schema({ timestamps: true })
export class PasswordRecoveryCodeData {
  @Prop({ type: String, required: true, trim: true, minlength: 1, maxlength: 100 })
  userId: string;

  @Prop({ type: String, required: true, trim: true, minlength: 1, maxlength: 100 })
  passwordRecoveryCode: string;

  @Prop({ type: Date, required: true, expires: SETTINGS.PASSWORD_RECOVERY_CODE_EXPIRATION_TIME_IN_DB_IN_SECONDS })
  expirationDate: Date;

  createdAt: Date;
  updatedAt: Date;

  @Prop({ type: Date, default: null })
  deletedAt: Date | null;

  /*Метод для создания данных о коде восстановления пароля пользователя.*/
  public static createInstance(dto: CreatePasswordRecoveryCodeDataDomainDTO): PasswordRecoveryCodeDataDocumentType {
    const recoveryCodeData = new this();
    recoveryCodeData.userId = dto.userId;
    recoveryCodeData.passwordRecoveryCode = dto.passwordRecoveryCode;
    recoveryCodeData.expirationDate = dto.expirationDate;
    return recoveryCodeData as PasswordRecoveryCodeDataDocumentType;
  }

  /*Метод для изменения данных о коде восстановления пароля пользователя.*/
  public updateInstance(dto: UpdatePasswordRecoveryCodeDataDomainDTO): void {
    this.passwordRecoveryCode = dto.passwordRecoveryCode;
    this.expirationDate = dto.expirationDate;
  }
}

/*Создаем схему для данных о коде восстановления пароля пользователя на основе класса для сущности данных о коде
восстановления пароля пользователя.*/
export const PasswordRecoveryCodeDataSchema = SchemaFactory.createForClass(PasswordRecoveryCodeData);
/*Регистрируем методы класса для сущности данных о коде восстановления пароля пользователя в схеме для данных о коде
восстановления пароля пользователя.*/
PasswordRecoveryCodeDataSchema.loadClass(PasswordRecoveryCodeData);
