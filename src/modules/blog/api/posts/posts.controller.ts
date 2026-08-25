import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, Query } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { PostsService } from '../../application/posts/posts.service';
import { CommentsQueryService } from '../../application/comments/comments.query-service';
import { PostsQueryService } from '../../application/posts/posts.query-service';
import { ErrorsMessagesSwaggerType } from '../../../../core/validation/types/errors-messages.type';
import { CreatePostInputDTO } from './input-dto/create-post.input-dto';
import { GetCommentListByPostIdQueryInputDTO } from './input-dto/query/get-comment-list-by-post-id-query.input-dto';
import { GetPostListQueryInputDTO } from './input-dto/query/get-post-list-query.input-dto';
import { UpdatePostInputDTO } from './input-dto/update-post.input-dto';
import { PaginationMetaDataOutputDTO } from '../../../../core/pagination/output-dto/pagination-meta-data.output-dto';
import { CommentListOutputDTO } from '../comments/output-dto/comment-list.output-dto';
import { PaginatedCommentListOutputDTO } from '../comments/output-dto/paginated-comment-list.output-dto';
import { PaginatedPostListOutputDTO } from './output-dto/paginated-post-list.output-dto';
import { PostOutputDTO } from './output-dto/post.output-dto';
import { PostListOutputDTO } from './output-dto/post-list.output-dto';
import { SETTINGS } from '../../../../core/settings/settings';

/*Контроллер для постов.*/
@ApiTags('Posts')
@Controller(SETTINGS.POSTS_PREFIX)
export class PostsController {
  constructor(
    private readonly postsService: PostsService,
    private readonly postsQueryService: PostsQueryService,
    private readonly commentsQueryService: CommentsQueryService
  ) {}

  /*001. POST-запрос по созданию поста.*/
  @ApiOperation({ summary: 'Create a post' })
  @ApiCreatedResponse({ type: PostOutputDTO, description: 'Returns the created post' })
  @ApiBadRequestResponse({ description: 'The input data is invalid', type: ErrorsMessagesSwaggerType })
  @ApiNotFoundResponse({ description: 'The blog does not exist', type: ErrorsMessagesSwaggerType })
  @Post(SETTINGS.CREATE_POST_PATH)
  @HttpCode(HttpStatus.CREATED)
  public async createPost(@Body() body: CreatePostInputDTO): Promise<PostOutputDTO> {
    /*Просим сервис "PostsService" создать пост.*/
    const postId: string = await this.postsService.create(body);
    /*Просим сервис "PostsService" найти созданный пост по ID.*/
    return await this.postsService.findById(postId);
  }

  /*002. GET-запрос по поиску поста по ID, используя URI-параметры.*/
  @ApiOperation({ summary: 'Get a post by ID' })
  @ApiOkResponse({ type: PostOutputDTO, description: 'Returns the post' })
  @ApiNotFoundResponse({ description: 'The post does not exist', type: ErrorsMessagesSwaggerType })
  @ApiParam({ name: 'id', description: `A post's ID`, format: 'ObjectId' })
  @Get(SETTINGS.GET_POST_BY_ID_PATH)
  @HttpCode(HttpStatus.OK)
  public async getPostById(@Param('id') id: string): Promise<PostOutputDTO> {
    /*Просим query-сервис "PostsQueryService" найти пост по ID.*/
    return await this.postsQueryService.findById(id);
  }

  /*003. GET-запрос по поиску постов с пагинацией, используя query-параметры.*/
  @ApiOperation({ summary: `Get a list of posts with pagination` })
  @ApiOkResponse({
    type: PaginatedPostListOutputDTO,
    description: 'Returns a list of posts with pagination',
  })
  @ApiNotFoundResponse({ description: 'The blog does not exist', type: ErrorsMessagesSwaggerType })
  @Get(SETTINGS.GET_POST_LIST_PATH)
  @HttpCode(HttpStatus.OK)
  public async getPostList(
    @Query() query: GetPostListQueryInputDTO
  ): Promise<PaginationMetaDataOutputDTO<PostListOutputDTO>> {
    /*Просим query-сервис "PostsQueryService" найти посты.*/
    return await this.postsQueryService.findAll(query);
  }

  /*004. GET-запрос по поиску комментариев с пагинацией по ID поста, используя query-параметры.*/
  @ApiOperation({ summary: `Get a list of comments by a post's ID with pagination` })
  @ApiOkResponse({
    type: PaginatedCommentListOutputDTO,
    description: 'Returns a list of comments with pagination',
  })
  @ApiNotFoundResponse({ description: 'The post does not exist', type: ErrorsMessagesSwaggerType })
  @ApiParam({ name: 'postId', description: `A post's ID`, format: 'ObjectId' })
  @Get(SETTINGS.GET_COMMENT_LIST_BY_POST_ID_PATH)
  @HttpCode(HttpStatus.OK)
  public async getCommentListByPostId(
    @Param('postId') id: string,
    @Query() query: GetCommentListByPostIdQueryInputDTO
  ): Promise<PaginationMetaDataOutputDTO<CommentListOutputDTO>> {
    /*Просим query-сервис "CommentsQueryService" найти комментарии по ID поста.*/
    return await this.commentsQueryService.findAllByPostId(id, query);
  }

  /*005. PUT-запрос по изменению поста по ID, используя URI-параметры.*/
  @ApiOperation({ summary: 'Update a post by ID' })
  @ApiNoContentResponse({ description: 'The post has been updated' })
  @ApiNotFoundResponse({ description: 'The post does not exist', type: ErrorsMessagesSwaggerType })
  @ApiParam({ name: 'id', description: `A post's ID`, format: 'ObjectId' })
  @Put(SETTINGS.UPDATE_POST_BY_ID_PATH)
  @HttpCode(HttpStatus.NO_CONTENT)
  public async updatePostById(@Param('id') id: string, @Body() body: UpdatePostInputDTO): Promise<void> {
    /*Просим сервис "PostsService" изменить пост по ID.*/
    await this.postsService.updateById(id, body);
  }

  /*006. DELETE-запрос по удалению поста по ID, используя URI-параметры.*/
  @ApiOperation({ summary: 'Delete a post by ID' })
  @ApiNoContentResponse({ description: 'The post has been deleted' })
  @ApiNotFoundResponse({ description: 'The post does not exist', type: ErrorsMessagesSwaggerType })
  @ApiParam({ name: 'id', description: `A post's ID`, format: 'ObjectId' })
  @Delete(SETTINGS.DELETE_POST_BY_ID_PATH)
  @HttpCode(HttpStatus.NO_CONTENT)
  public async deletePostById(@Param('id') id: string): Promise<void> {
    /*Просим сервис "PostsService" удалить пост по ID.*/
    await this.postsService.deleteById(id);
  }
}
