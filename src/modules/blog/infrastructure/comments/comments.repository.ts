import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Comment } from '../../domain/comments/comment.entity';
import { CommentDocumentType } from '../../domain/comments/document-types/comment.document-type';
import type { CommentModelType } from '../../domain/comments/model-types/comment.model-type';

/*Репозиторий для комментариев.*/
@Injectable()
export class CommentsRepository {
  public constructor(@InjectModel(Comment.name) private readonly commentModel: CommentModelType) {}

  /*Метод для сохранения комментария в БД.*/
  public async save(comment: CommentDocumentType): Promise<void> {
    await comment.save();
  }

  /*Метод для hard удаления комментариев по ID поста в БД.*/
  public async deleteAllByPostId(id: string): Promise<void> {
    /*Просим модель "CommentModel" удалить комментарии по ID поста в БД.*/
    await this.commentModel.deleteMany({ postId: id });
  }

  /*Метод для hard удаления комментариев по ID постов в БД.*/
  public async deleteAllByPostIds(ids: string[]): Promise<void> {
    /*Просим модель "CommentModel" удалить комментарии по ID постов в БД.*/
    await this.commentModel.deleteMany({ postId: { $in: ids } });
  }
}
