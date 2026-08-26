import { Controller, Get, HttpCode, HttpStatus, Param } from '@nestjs/common';
import { ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { CommentsQueryService } from '../../application/comments/comments.query-service';
import { ErrorsMessagesSwaggerType } from '../../../../core/validation/types/errors-messages.type';
import { CommentOutputDTO } from './output-dto/comment.output-dto';
import { SETTINGS } from '../../../../core/settings/settings';

/*Контроллер для комментариев.*/
@ApiTags('Comments')
@Controller(SETTINGS.COMMENTS_PREFIX)
export class CommentsController {
  public constructor(private readonly commentsQueryService: CommentsQueryService) {}

  /*001. GET-запрос по поиску комментария по ID, используя URI-параметры.*/
  @ApiOperation({ summary: 'Get a comment by ID' })
  @ApiOkResponse({ type: CommentOutputDTO, description: 'Returns the comment' })
  @ApiNotFoundResponse({ description: 'The comment does not exist', type: ErrorsMessagesSwaggerType })
  @ApiParam({ name: 'id', description: `A comment's ID`, format: 'ObjectId' })
  @Get(SETTINGS.GET_COMMENT_BY_ID_PATH)
  @HttpCode(HttpStatus.OK)
  public async getCommentById(@Param('id') id: string): Promise<CommentOutputDTO> {
    /*Просим query-сервис "CommentsQueryService" найти комментарий по ID.*/
    return this.commentsQueryService.findById(id);
  }
}
