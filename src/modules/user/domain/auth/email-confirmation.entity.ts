import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { SETTINGS } from '../../../../core/settings/settings';
import { EmailConfirmationDocumentType } from './document-types/email-confirmation.document-type';
import { CreateEmailConfirmationDomainDTO } from './domain-dto/create-email-confirmation.domain-dto';
import { UpdateEmailConfirmationDomainDTO } from './domain-dto/update-email-confirmation.domain-dto';

/*Класс для сущности данных о подтверждении регистрации пользователя.*/
@Schema({ timestamps: true })
export class EmailConfirmation {
  @Prop({ type: String, required: true, trim: true, minlength: 1, maxlength: 100 })
  userId: string;

  @Prop({ type: String, required: true, trim: true, minlength: 1, maxlength: 100 })
  confirmationCode: string;

  @Prop({ type: Date, required: true, expires: SETTINGS.COMPLETE_REGISTRATION_CODE_EXPIRATION_TIME_IN_DB_IN_SECONDS })
  expirationDate: Date;

  createdAt: Date;
  updatedAt: Date;

  @Prop({ type: Date, default: null })
  deletedAt: Date | null;

  /*Метод для создания данных о подтверждении регистрации пользователя.*/
  public static createInstance(dto: CreateEmailConfirmationDomainDTO): EmailConfirmationDocumentType {
    const emailConfirmation = new this();
    emailConfirmation.userId = dto.userId;
    emailConfirmation.confirmationCode = dto.confirmationCode;
    emailConfirmation.expirationDate = dto.expirationDate;
    return emailConfirmation as EmailConfirmationDocumentType;
  }

  /*Метод для изменения данных о подтверждении регистрации пользователя.*/
  public updateInstance(dto: UpdateEmailConfirmationDomainDTO): void {
    this.confirmationCode = dto.confirmationCode;
    this.expirationDate = dto.expirationDate;
  }
}

/*Создаем схему для данных о подтверждении регистрации пользователя на основе класса для сущности данных о подтверждении
регистрации пользователя.*/
export const EmailConfirmationSchema = SchemaFactory.createForClass(EmailConfirmation);
/*Регистрируем методы класса для сущности данных о подтверждении регистрации пользователя в схеме для данных о
подтверждении регистрации пользователя.*/
EmailConfirmationSchema.loadClass(EmailConfirmation);
