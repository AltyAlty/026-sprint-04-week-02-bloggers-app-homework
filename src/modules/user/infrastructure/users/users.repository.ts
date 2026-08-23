import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { DeleteResult } from 'mongoose';
import { normalizeEmail } from '../../../../core/utils/email/normalize-email.util';
import { UserDocumentType } from '../../domain/users/document-types/user.document-type';
import type { UserModelType } from '../../domain/users/model-types/user.model-type';
import { User } from '../../domain/users/user.entity';

/*Репозиторий для пользователей.*/
@Injectable()
export class UsersRepository {
  constructor(@InjectModel(User.name) private readonly UserModel: UserModelType) {}

  /*Метод для сохранения пользователя в БД.*/
  public async save(user: UserDocumentType): Promise<void> {
    await user.save();
  }

  /*Метод для поиска пользователя по ID в БД.*/
  public async findById(id: string): Promise<UserDocumentType | null> {
    /*Просим модель "UserModel" найти пользователя по ID в БД.*/
    return await this.UserModel.findOne({ _id: id, deletedAt: null });
  }

  /*Метод для поиска пользователя по логину в БД.*/
  public async findByLogin(login: string): Promise<UserDocumentType | null> {
    /*Просим модель "UserModel" найти пользователя по логину в БД.*/
    return await this.UserModel.findOne({ login, deletedAt: null });
  }

  /*Метод для поиска пользователя по email в БД.*/
  public async findByEmail(email: string): Promise<UserDocumentType | null> {
    /*Просим модель "UserModel" найти пользователя по email в БД.*/
    return await this.UserModel.findOne({ email: normalizeEmail(email), deletedAt: null });
  }

  /*Метод для поиска пользователя по логину или email в БД.*/
  public async findByLoginOrEmail(loginOrEmail: string): Promise<UserDocumentType | null> {
    /*Просим модель "UserModel" найти пользователя по логину или email в БД.*/
    return await this.UserModel.findOne({
      $or: [{ email: normalizeEmail(loginOrEmail) }, { login: loginOrEmail }],
      deletedAt: null,
    });
  }

  /*Метод для hard удаления пользователя по ID в БД.*/
  public async deleteById(id: string): Promise<boolean> {
    /*Просим модель "UserModel" удалить пользователя по ID в БД.*/
    const result: DeleteResult = await this.UserModel.deleteOne({ _id: id });
    /*Возращаем статус операции по удалению пользователя по ID в БД.*/
    return result.deletedCount === 1;
  }
}
