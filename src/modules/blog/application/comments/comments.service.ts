import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { CommentsRepository } from '../../infrastructure/comments/comments.repository';
import { Comment } from '../../domain/comments/comment.entity';
import type { CommentModelType } from '../../domain/comments/model-types/comment.model-type';

/*Сервис для комментариев.*/
@Injectable()
export class CommentsService {
  public constructor(
    @InjectModel(Comment.name)
    private readonly commentModel: CommentModelType,
    private readonly commentsRepository: CommentsRepository
  ) {}

  /*Метод для hard удаления комментариев по ID поста.*/
  public async deleteAllByPostId(id: string): Promise<void> {
    /*Просим репозиторий "CommentsRepository" удалить комментарии по ID поста в БД.*/
    await this.commentsRepository.deleteAllByPostId(id);
  }

  /*Метод для hard удаления комментариев по ID постов.*/
  public async deleteAllByPostIds(ids: string[]): Promise<void> {
    /*Просим репозиторий "CommentsRepository" удалить комментарии по ID постов в БД.*/
    await this.commentsRepository.deleteAllByPostIds(ids);
  }
}
