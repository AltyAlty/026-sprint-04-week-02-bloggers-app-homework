import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { CommentsService } from '../comments/comments.service';
import { BlogsRepository } from '../../infrastructure/blogs/blogs.repository';
import { PostsRepository } from '../../infrastructure/posts/posts.repository';
import { NewestPostLikeListOutputDTO } from '../../api/posts/output-dto/newest-post-like-list.output-dto';
import { PostOutputDTO } from '../../api/posts/output-dto/post.output-dto';
import { PostLikeStatusOutputDTO } from '../../api/posts/output-dto/post-like-status.output-dto';
import { DomainException, DomainExceptionCode } from '../../../../core/exceptions/domain/domain.exception';
import { BlogDocumentType } from '../../domain/blogs/document-types/blog.document-type';
import { PostDocumentType } from '../../domain/posts/document-types/post.document-type';
import { PostLikeDataDocumentType } from '../../domain/posts/document-types/post-like-data.document-type';
import type { PostModelType } from '../../domain/posts/model-types/post.model-type';
import { Post } from '../../domain/posts/post.entity';
import { CreatePostDTO } from './dto/create-post.dto';
import { CreatePostForBlogDTO } from './dto/create-post-for-blog.dto';
import { UpdatePostDTO } from './dto/update-post.dto';

/*Сервис для постов.*/
@Injectable()
export class PostsService {
  constructor(
    @InjectModel(Post.name)
    private readonly PostModel: PostModelType,
    private readonly commentsService: CommentsService,
    private readonly blogsRepository: BlogsRepository,
    private readonly postsRepository: PostsRepository
  ) {}

  /*Метод для создания поста.*/
  public async create(dto: CreatePostDTO): Promise<PostOutputDTO> {
    /*Просим репозиторий "BlogsRepository" найти блог по ID.*/
    const blog: BlogDocumentType | null = await this.blogsRepository.findById(dto.blogId);

    /*Если блог не был найден, то выбрасываем исключение с информацией об этом.*/
    if (!blog)
      throw new DomainException({
        code: DomainExceptionCode.BlogNotFoundWhilePostCreating,
        message: 'Blog to create a post not found',
        field: 'blogId',
      });

    /*Если блог не был найден, то просим модель "PostModel" создать пост.*/
    const post: PostDocumentType = this.PostModel.createInstance({ ...dto, blogName: blog.name });
    /*Просим репозиторий "PostsRepository" сохранить пост в БД.*/
    await this.postsRepository.save(post);
    /*Преобразовываем пост из БД в подготовленный для отправки клиенту пост и возвращаем его.*/
    return PostOutputDTO.mapFromPostDocumentTypeToPostOutputDTO(post, PostLikeStatusOutputDTO.None, []);
  }

  /*Метод для создания поста в блоге.*/
  public async createForBlog(dto: CreatePostForBlogDTO, blogId: string): Promise<PostOutputDTO> {
    /*Просим репозиторий "BlogsRepository" найти блог по ID.*/
    const blog: BlogDocumentType | null = await this.blogsRepository.findById(blogId);

    /*Если блог не был найден, то выбрасываем исключение с информацией об этом.*/
    if (!blog)
      throw new DomainException({
        code: DomainExceptionCode.BlogNotFoundWhilePostCreating,
        message: 'Blog to create a post not found',
        field: 'blogId',
      });

    /*Если блог не был найден, то просим модель "PostModel" создать пост в блоге.*/
    const post: PostDocumentType = this.PostModel.createInstance({ ...dto, blogId, blogName: blog.name });
    /*Просим репозиторий "PostsRepository" сохранить пост в БД.*/
    await this.postsRepository.save(post);
    /*Преобразовываем пост из БД в подготовленный для отправки клиенту пост и возвращаем его.*/
    return PostOutputDTO.mapFromPostDocumentTypeToPostOutputDTO(post, PostLikeStatusOutputDTO.None, []);
  }

  /*Метод для поиска поста по ID.*/
  public async findById(id: string, userId?: string): Promise<PostOutputDTO> {
    /*Просим репозиторий "PostsRepository" найти пост по ID в БД.*/
    const post: PostDocumentType | null = await this.postsRepository.findById(id);

    /*Если пост не был найден, то выбрасываем исключение с информацией об этом.*/
    if (!post)
      throw new DomainException({ code: DomainExceptionCode.PostNotFound, message: 'Post not found', field: 'id' });

    /*Если пост был найден, то формируем статус лайка поста.*/
    let likeStatus: PostLikeStatusOutputDTO = PostLikeStatusOutputDTO.None;

    /*Если в запросе был указан AT.*/
    if (userId) {
      /*Просим репозиторий "PostsRepository" найти данные о лайке поста по ID поста и ID пользователя в БД.*/
      const postLikeData: PostLikeDataDocumentType | null =
        await this.postsRepository.findPostLikeDataByPostIdAndUserId(id, userId);

      /*Если данные о лайке поста были найдены, то получаем статус лайка.*/
      if (postLikeData) likeStatus = postLikeData.likeStatus as unknown as PostLikeStatusOutputDTO;
    }

    /*Просим репозиторий "PostsRepository" найти данные о трех последних лайках поста по ID поста в БД.*/
    const newestLikes: NewestPostLikeListOutputDTO = await this.postsRepository.findLastThreePostLikes(id);
    /*Преобразовываем пост из БД в подготовленный для отправки клиенту пост и возвращаем его.*/
    return PostOutputDTO.mapFromPostDocumentTypeToPostOutputDTO(post, likeStatus, newestLikes);
  }

  /*Метод для поиска поста по ID без выброса исключений.*/
  public async findByIdWithoutExceptions(id: string): Promise<PostDocumentType | null> {
    /*Просим репозиторий "PostsRepository" найти поста по ID в БД.*/
    return this.postsRepository.findById(id);
  }

  /*Метод для изменения поста по ID.*/
  public async updateById(id: string, dto: UpdatePostDTO): Promise<void> {
    /*Просим сервис "PostsService" найти пост по ID в БД.*/
    const post: PostDocumentType | null = await this.findByIdWithoutExceptions(id);

    /*Если пост не был найден, то выбрасываем исключение с информацией об этом.*/
    if (!post)
      throw new DomainException({
        code: DomainExceptionCode.PostNotFoundWhileUpdating,
        message: 'Post to update not found',
        field: 'id',
      });

    /*Если пост был найден, то изменяем его.*/
    post.update(dto);
    /*Просим репозиторий "PostsRepository" сохранить измененный пост.*/
    await this.postsRepository.save(post);
  }

  /*Метод для soft удаления поста по ID.*/
  public async markAsDeletedByID(id: string) {
    /*Просим сервис "PostsService" найти пост по ID в БД.*/
    const post: PostDocumentType | null = await this.findByIdWithoutExceptions(id);

    /*Если пост не был найден, то выбрасываем исключение с информацией об этом.*/
    if (!post)
      throw new DomainException({
        code: DomainExceptionCode.PostNotFoundWhileDeleting,
        message: 'Post to delete not found',
        field: 'id',
      });

    /*Если пост был найден, то помечаем его как удаленный.*/
    post.markAsDeleted();
    /*Просим репозиторий "PostsRepository" сохранить удаленный пост.*/
    await this.postsRepository.save(post);
  }

  /*Метод для hard удаления поста по ID.*/
  public async deleteById(id: string): Promise<void> {
    /*Просим сервис "PostsService" найти пост по ID в БД.*/
    const post: PostDocumentType | null = await this.findByIdWithoutExceptions(id);

    /*Если пост не был найден, то выбрасываем исключение с информацией об этом.*/
    if (!post)
      throw new DomainException({
        code: DomainExceptionCode.PostNotFoundWhileDeleting,
        message: 'Post to delete not found',
        field: 'id',
      });

    /*Если пост был найден, то просим репозиторий "PostsRepository" удалить пост по ID в БД.*/
    await this.postsRepository.deleteById(id);
    /*Просим сервис "CommentsService" удалить комментарии по ID поста.*/
    await this.commentsService.deleteAllByPostId(id);
  }

  /*Метод для hard удаления постов по ID блога.*/
  public async deleteAllByBlogId(id: string): Promise<void> {
    /*Просим репозиторий "PostsRepository" найти посты по ID блога в БД.*/
    const posts: PostDocumentType[] = await this.postsRepository.findAllByBlogId(id);

    /*Если посты были найдены, то получаем массив ID постов внутри блога и просим сервис "CommentsService" удалить
    комментарии по ID постов.*/
    if (posts.length > 0) {
      const postIds: string[] = posts.map(post => post._id.toString());
      await this.commentsService.deleteAllByPostIds(postIds);
    }

    /*Просим репозиторий "PostsRepository" удалить посты по ID блога в БД.*/
    await this.postsRepository.deleteAllByBlogId(id);
  }
}
