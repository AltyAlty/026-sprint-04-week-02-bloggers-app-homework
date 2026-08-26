import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, Min } from 'class-validator';
import { SortDirectionInputDTO } from './sort-direction.input-dto';

/*Input DTO для объекта с настройками пагинации по умолчанию.*/
export class DefaultPaginationSettingsInputDTO {
  @ApiPropertyOptional({ default: 1, description: 'Page number' })
  @Min(1)
  @IsInt()
  @Type((): NumberConstructor => Number)
  @IsOptional()
  public pageNumber: number = 1;

  @ApiPropertyOptional({ default: 10, description: 'Page size' })
  @Min(1)
  @IsInt()
  @Type((): NumberConstructor => Number)
  @IsOptional()
  public pageSize: number = 10;

  @ApiPropertyOptional({
    enum: SortDirectionInputDTO,
    enumName: 'SortDirectionInputDTO',
    default: SortDirectionInputDTO.Desc,
    description: 'Sorting direction',
  })
  @IsEnum(SortDirectionInputDTO)
  @IsOptional()
  public sortDirection: SortDirectionInputDTO = SortDirectionInputDTO.Desc;

  /*Метод для подсчета сколько записей надо пропустить перед тем, как начать отдавать запрошенную страницу
  "pageNumber".*/
  public calculateSkip(): number {
    return (this.pageNumber - 1) * this.pageSize;
  }
}
