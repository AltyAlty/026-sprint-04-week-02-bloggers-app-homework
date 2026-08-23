import { IsNotEmpty, IsString, IsUrl, Length, Matches } from 'class-validator';
import { Trim } from '../../../../../core/decorators/transformation/trim.transformation-decorator';

/*Валидационный Input DTO для создания блога с валидацией при помощи библиотеки class-validator.*/
export class CreateBlogInputDTO {
  @Length(1, 15, { message: 'Field "name" must be between 1 and 15 characters' })
  @IsNotEmpty({ message: 'Field "name" must not be empty' })
  @IsString({ message: 'Field "name" must be a string' })
  @Trim()
  name: string;

  @Length(1, 500, { message: 'Field "description" must be between 1 and 500 characters' })
  @IsNotEmpty({ message: 'Field "description" must not be empty' })
  @IsString({ message: 'Field "description" must be a string' })
  @Trim()
  description: string;

  @IsUrl({}, { message: 'Field "websiteUrl" is invalid' })
  @Matches(/^https:\/\/([a-zA-Z0-9_-]+\.)+[a-zA-Z0-9_-]+(\/[a-zA-Z0-9_-]+)*\/?$/, {
    message: 'Field "websiteUrl" is invalid',
  })
  @Length(5, 100, { message: 'Field "websiteUrl" must be between 5 and 100 characters' })
  @IsNotEmpty({ message: 'Field "websiteUrl" must not be empty' })
  @IsString({ message: 'Field "websiteUrl" must be a string' })
  @Trim()
  websiteUrl: string;
}
