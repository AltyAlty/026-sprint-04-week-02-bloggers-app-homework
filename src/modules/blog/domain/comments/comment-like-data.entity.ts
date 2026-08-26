import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { COMMENT_VALIDATION_CONSTRAINTS } from '../../../../core/validation/constraints/comment.validation-constraints';
import { USER_VALIDATION_CONSTRAINTS } from '../../../../core/validation/constraints/user.validation-constraints';
import { CommentLikeStatusDomainDTO } from './domain-dto/comment-like-status.domain-dto';

/*Класс для сущности данных о лайке комментария.*/
@Schema()
export class CommentLikeData {
  @Prop({
    type: String,
    required: true,
    trim: true,
    minlength: COMMENT_VALIDATION_CONSTRAINTS.ID.MIN_LENGTH,
    maxlength: COMMENT_VALIDATION_CONSTRAINTS.ID.MAX_LENGTH,
  })
  public commentId: string;

  @Prop({
    type: String,
    required: true,
    trim: true,
    minlength: USER_VALIDATION_CONSTRAINTS.ID.MIN_LENGTH,
    maxlength: USER_VALIDATION_CONSTRAINTS.ID.MAX_LENGTH,
  })
  public userId: string;

  @Prop({ type: String, required: true, enum: Object.values(CommentLikeStatusDomainDTO) })
  public likeStatus: string;
}

/*Создаем схему для данных о лайке комментария на основе класса для сущности данных о лайке комментария.*/
export const CommentLikeDataSchema = SchemaFactory.createForClass(CommentLikeData);
/*Регистрируем методы класса для сущности данных о лайке комментария в схеме для данных о лайке комментария.*/
CommentLikeDataSchema.loadClass(CommentLikeData);
