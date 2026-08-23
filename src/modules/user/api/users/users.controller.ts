import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiParam } from '@nestjs/swagger';
import { UsersService } from '../../application/users/users.service';
import { UsersQueryService } from '../../application/users/users.query-service';
import { CreateUserInputDTO } from './input-dto/create-user.input-dto';
import { GetUserListQueryInputDTO } from './input-dto/query/get-user-list-query.input-dto';
import { PaginationMetaDataOutputDTO } from '../../../../core/pagination/output-dto/pagination-meta-data.output-dto';
import { UserOutputDTO } from './output-dto/user.output-dto';
import { UserListOutputDTO } from './output-dto/user-list.output-dto';
import { BasicAuthGuard } from '../../../../core/guards/basic-auth/basic-auth.guard';
import { SETTINGS } from '../../../../core/settings/settings';

/*Контроллер для пользователей.*/
@Controller(SETTINGS.USERS_PREFIX)
/*Подключаем гард для basic авторизации ко всем методам контроллера.*/
@UseGuards(BasicAuthGuard)
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly usersQueryService: UsersQueryService
  ) {}

  /*001. POST-запрос по созданию пользователя.*/
  @Post(SETTINGS.CREATE_USER_PATH)
  @HttpCode(HttpStatus.CREATED)
  public async createUser(@Body() body: CreateUserInputDTO): Promise<UserOutputDTO> {
    /*Просим сервис "UsersService" создать пользователя.*/
    const userId: string = await this.usersService.createConfirmedUser(body);
    /*Просим сервис "UsersService" найти созданного пользователя по ID.*/
    return await this.usersService.findById(userId);
  }

  /*002. GET-запрос по поиску пользователей с пагинацией, используя query-параметры.*/
  @Get(SETTINGS.GET_USER_LIST_PATH)
  public async getUserList(
    @Query() query: GetUserListQueryInputDTO
  ): Promise<PaginationMetaDataOutputDTO<UserListOutputDTO>> {
    /*Просим query-сервис "UsersQueryService" найти пользователей.*/
    return await this.usersQueryService.findAll(query);
  }

  /*003. DELETE-запрос по удалению пользователя по ID, используя URI-параметры.*/
  @ApiParam({ name: 'id' })
  @Delete(SETTINGS.DELETE_USER_BY_ID_PATH)
  @HttpCode(HttpStatus.NO_CONTENT)
  public async deleteUserById(@Param('id') id: string): Promise<void> {
    /*Просим сервис "UsersService" удалить блог по ID.*/
    await this.usersService.delete(id);
  }
}
