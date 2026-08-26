import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { POST_VALIDATION_CONSTRAINTS } from '../../../../core/validation/constraints/post.validation-constraints';
import { USER_VALIDATION_CONSTRAINTS } from '../../../../core/validation/constraints/user.validation-constraints';
import { PostLikeStatusDomainDTO } from './domain-dto/post-like-status.domain-dto';

/*Класс для сущности данных о лайке поста.*/
@Schema()
export class PostLikeData {
  @Prop({
    type: String,
    required: true,
    trim: true,
    minlength: POST_VALIDATION_CONSTRAINTS.ID.MIN_LENGTH,
    maxlength: POST_VALIDATION_CONSTRAINTS.ID.MAX_LENGTH,
  })
  public postId: string;

  @Prop({
    type: String,
    required: true,
    trim: true,
    minlength: USER_VALIDATION_CONSTRAINTS.ID.MIN_LENGTH,
    maxlength: USER_VALIDATION_CONSTRAINTS.ID.MAX_LENGTH,
  })
  public userId: string;

  @Prop({
    type: String,
    required: true,
    trim: true,
    minlength: USER_VALIDATION_CONSTRAINTS.LOGIN.MIN_LENGTH,
    maxlength: USER_VALIDATION_CONSTRAINTS.LOGIN.MAX_LENGTH,
  })
  public login: string;

  @Prop({ type: String, required: true, enum: Object.values(PostLikeStatusDomainDTO) })
  public likeStatus: string;

  @Prop({ type: Date, immutable: true, default: Date.now })
  public addedAt: Date;
}

/*Создаем схему для данных о лайке поста на основе класса для сущности данных о лайке поста.*/
export const PostLikeDataSchema = SchemaFactory.createForClass(PostLikeData);
/*Регистрируем методы класса для сущности данных о лайке поста в схеме для данных о лайке поста.*/
PostLikeDataSchema.loadClass(PostLikeData);
