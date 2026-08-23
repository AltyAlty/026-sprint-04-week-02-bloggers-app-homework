import { IsNotEmpty, IsString, Length } from 'class-validator';
import { Trim } from '../../../../../core/decorators/transformation/trim.transformation-decorator';

/*Валидационный Input DTO для создания поста в блоге.*/
export class CreatePostForBlogInputDTO {
  @Length(1, 30, { message: 'Field "title" must be between 1 and 30 characters' })
  @IsNotEmpty({ message: 'Field "title" must not be empty' })
  @IsString({ message: 'Field "title" must be a string' })
  @Trim()
  title: string;

  @Length(1, 100, { message: 'Field "shortDescription" must be between 1 and 100 characters' })
  @IsNotEmpty({ message: 'Field "shortDescription" must not be empty' })
  @IsString({ message: 'Field "shortDescription" must be a string' })
  @Trim()
  shortDescription: string;

  @Length(1, 1000, { message: 'Field "content" must be between 1 and 1000 characters' })
  @IsNotEmpty({ message: 'Field "content" must not be empty' })
  @IsString({ message: 'Field "content" must be a string' })
  @Trim()
  content: string;
}
