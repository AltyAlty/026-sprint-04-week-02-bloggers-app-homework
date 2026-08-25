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
import { BlogsService } from '../../application/blogs/blogs.service';
import { PostsService } from '../../application/posts/posts.service';
import { BlogsQueryService } from '../../application/blogs/blogs.query-service';
import { PostsQueryService } from '../../application/posts/posts.query-service';
import { ErrorsMessagesSwaggerType } from '../../../../core/validation/types/errors-messages.type';
import { CreateBlogInputDTO } from './input-dto/create-blog.input-dto';
import { CreatePostForBlogInputDTO } from './input-dto/create-post-for-blog.input-dto';
import { GetBlogListQueryInputDTO } from './input-dto/query/get-blog-list-query.input-dto';
import { GetPostListByBlogIdQueryInputDTO } from './input-dto/query/get-post-list-by-blog-id-query.input-dto';
import { UpdateBlogInputDTO } from './input-dto/update-blog.input-dto';
import { PaginationMetaDataOutputDTO } from '../../../../core/pagination/output-dto/pagination-meta-data.output-dto';
import { PaginatedPostListOutputDTO } from '../posts/output-dto/paginated-post-list.output-dto';
import { PostOutputDTO } from '../posts/output-dto/post.output-dto';
import { PostListOutputDTO } from '../posts/output-dto/post-list.output-dto';
import { BlogOutputDTO } from './output-dto/blog.output-dto';
import { BlogListOutputDTO } from './output-dto/blog-list.output-dto';
import { PaginatedBlogListOutputDTO } from './output-dto/paginated-blog-list.output-dto';
import { SETTINGS } from '../../../../core/settings/settings';

/*Контроллер для блогов.*/
@ApiTags('Blogs')
@Controller(SETTINGS.BLOGS_PREFIX)
export class BlogsController {
  constructor(
    private readonly blogsService: BlogsService,
    private readonly blogsQueryService: BlogsQueryService,
    private readonly postsService: PostsService,
    private readonly postsQueryService: PostsQueryService
  ) {}

  /*001. POST-запрос по созданию блога.*/
  @ApiOperation({ summary: 'Create a blog' })
  @ApiCreatedResponse({ type: BlogOutputDTO, description: 'Returns the created blog' })
  @ApiBadRequestResponse({ description: 'The input data is invalid', type: ErrorsMessagesSwaggerType })
  @Post(SETTINGS.CREATE_BLOG_PATH)
  @HttpCode(HttpStatus.CREATED)
  public async createBlog(@Body() body: CreateBlogInputDTO): Promise<BlogOutputDTO> {
    /*Просим сервис "BlogsService" создать блог.*/
    const blogId: string = await this.blogsService.create(body);
    /*Просим сервис "BlogsService" найти созданный блог по ID.*/
    return await this.blogsService.findById(blogId);
  }

  /*002. POST-запрос по созданию поста в блоге.*/
  @ApiOperation({ summary: 'Create a post for a blog' })
  @ApiCreatedResponse({ type: PostOutputDTO, description: 'Returns the created post' })
  @ApiBadRequestResponse({ description: 'The input data is invalid', type: ErrorsMessagesSwaggerType })
  @ApiNotFoundResponse({ description: 'The blog does not exist', type: ErrorsMessagesSwaggerType })
  @ApiParam({ name: 'blogId', description: `A blog's ID`, format: 'ObjectId' })
  @Post(SETTINGS.CREATE_POST_FOR_BLOG_PATH)
  @HttpCode(HttpStatus.CREATED)
  public async createPostForBlog(
    @Param('blogId') id: string,
    @Body() body: CreatePostForBlogInputDTO
  ): Promise<PostOutputDTO> {
    /*Просим сервис "PostsService" создать пост в блоге.*/
    const postId: string = await this.postsService.createForBlog(body, id);
    /*Просим сервис "PostsService" найти созданный пост по ID.*/
    return await this.postsService.findById(postId);
  }

  /*003. GET-запрос по поиску блога по ID, используя URI-параметры.*/
  @ApiOperation({ summary: 'Get a blog by ID' })
  @ApiOkResponse({ type: BlogOutputDTO, description: 'Returns the blog' })
  @ApiNotFoundResponse({ description: 'The blog does not exist', type: ErrorsMessagesSwaggerType })
  @ApiParam({ name: 'id', description: `A blog's ID`, format: 'ObjectId' })
  @Get(SETTINGS.GET_BLOG_BY_ID_PATH)
  @HttpCode(HttpStatus.OK)
  public async getBlogById(@Param('id') id: string): Promise<BlogOutputDTO> {
    /*Просим query-сервис "BlogsQueryService" найти блог по ID.*/
    return await this.blogsQueryService.findById(id);
  }

  /*004. GET-запрос по поиску блогов с пагинацией, используя query-параметры.*/
  @ApiOperation({ summary: 'Get a list of blogs with pagination' })
  @ApiOkResponse({
    type: PaginatedBlogListOutputDTO,
    description: 'Returns a list of blogs with pagination',
  })
  @Get(SETTINGS.GET_BLOG_LIST_PATH)
  @HttpCode(HttpStatus.OK)
  public async getBlogList(
    @Query() query: GetBlogListQueryInputDTO
  ): Promise<PaginationMetaDataOutputDTO<BlogListOutputDTO>> {
    /*Просим query-сервис "BlogsQueryService" найти блоги.*/
    return await this.blogsQueryService.findAll(query);
  }

  /*005. GET-запрос по поиску постов с пагинацией по ID блога, используя query-параметры.*/
  @ApiOperation({ summary: `Get a list of posts by a blog's ID with pagination` })
  @ApiOkResponse({
    type: PaginatedPostListOutputDTO,
    description: 'Returns a list of posts with pagination',
  })
  @ApiNotFoundResponse({ description: 'The blog does not exist', type: ErrorsMessagesSwaggerType })
  @ApiParam({ name: 'blogId', description: `A blog's ID`, format: 'ObjectId' })
  @Get(SETTINGS.GET_POST_LIST_BY_BLOG_ID_PATH)
  @HttpCode(HttpStatus.OK)
  public async getPostListByBlogId(
    @Param('blogId') id: string,
    @Query() query: GetPostListByBlogIdQueryInputDTO
  ): Promise<PaginationMetaDataOutputDTO<PostListOutputDTO>> {
    /*Просим query-сервис "PostsQueryService" найти посты по ID блога.*/
    return await this.postsQueryService.findAll(query, id);
  }

  /*006. PUT-запрос по изменению блога по ID, используя URI-параметры.*/
  @ApiOperation({ summary: 'Update a blog by ID' })
  @ApiNoContentResponse({ description: 'The blog has been updated' })
  @ApiNotFoundResponse({ description: 'The blog does not exist', type: ErrorsMessagesSwaggerType })
  @ApiParam({ name: 'id', description: `A blog's ID`, format: 'ObjectId' })
  @Put(SETTINGS.UPDATE_BLOG_BY_ID_PATH)
  @HttpCode(HttpStatus.NO_CONTENT)
  public async updateBlogById(@Param('id') id: string, @Body() body: UpdateBlogInputDTO): Promise<void> {
    /*Просим сервис "BlogsService" изменить блог по ID.*/
    await this.blogsService.updateById(id, body);
  }

  /*007. DELETE-запрос по удалению блога по ID, используя URI-параметры.*/
  @ApiOperation({ summary: 'Delete a blog by ID' })
  @ApiNoContentResponse({ description: 'The blog has been deleted' })
  @ApiNotFoundResponse({ description: 'The blog does not exist', type: ErrorsMessagesSwaggerType })
  @ApiParam({ name: 'id', description: `A blog's ID`, format: 'ObjectId' })
  @Delete(SETTINGS.DELETE_BLOG_BY_ID_PATH)
  @HttpCode(HttpStatus.NO_CONTENT)
  public async deleteBlogById(@Param('id') id: string): Promise<void> {
    /*Просим сервис "BlogsService" удалить блог по ID.*/
    await this.blogsService.deleteById(id);
  }
}
