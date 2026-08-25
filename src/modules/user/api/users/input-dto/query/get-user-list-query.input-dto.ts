import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { DefaultPaginationSettingsInputDTO } from '../../../../../../core/pagination/input-dto/default-pagination-settings.input-dto';
import { UserSortFieldQueryInputDTO } from './user-sort-field-query.input-dto';

/*Input DTO для query-параметров при поиске пользователей.*/
export class GetUserListQueryInputDTO extends DefaultPaginationSettingsInputDTO {
  @ApiPropertyOptional({
    enum: UserSortFieldQueryInputDTO,
    enumName: 'UserSortFieldQueryInputDTO',
    default: UserSortFieldQueryInputDTO.CreatedAt,
    description: 'Term to sort by',
  })
  @IsEnum(UserSortFieldQueryInputDTO)
  @IsOptional()
  sortBy: UserSortFieldQueryInputDTO = UserSortFieldQueryInputDTO.CreatedAt;

  @ApiPropertyOptional({ default: null, description: 'Term to search by' })
  @IsString()
  @Transform(({ value }: { value: string }) => value?.trim())
  @IsOptional()
  searchLoginTerm: string | null = null;

  @ApiPropertyOptional({ default: null, description: 'Term to search by' })
  @IsString()
  @Transform(({ value }: { value: string }) => value?.trim())
  @IsOptional()
  searchEmailTerm: string | null = null;
}
