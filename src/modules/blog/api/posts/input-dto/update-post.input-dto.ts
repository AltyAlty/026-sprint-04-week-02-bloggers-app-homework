import { IsMongoId, IsNotEmpty, IsString, Length } from 'class-validator';
import { Trim } from '../../../../../core/decorators/transformation/trim.transformation-decorator';
import { POST_VALIDATION_CONSTRAINTS } from '../../../../../core/validation/constraints/post.validation-constraints';

/*Input DTO для изменения поста с валидацией при помощи библиотеки class-validator.*/
export class UpdatePostInputDTO {
  @Length(POST_VALIDATION_CONSTRAINTS.TITLE.MIN_LENGTH, POST_VALIDATION_CONSTRAINTS.TITLE.MAX_LENGTH, {
    message: 'Field "$property" must be between $constraint1 and $constraint2 characters',
  })
  @IsNotEmpty({ message: 'Field "$property" must not be empty' })
  @IsString({ message: 'Field "$property" must be a string' })
  @Trim()
  public title: string;

  @Length(
    POST_VALIDATION_CONSTRAINTS.SHORT_DESCRIPTION.MIN_LENGTH,
    POST_VALIDATION_CONSTRAINTS.SHORT_DESCRIPTION.MAX_LENGTH,
    {
      message: 'Field "$property" must be between $constraint1 and $constraint2 characters',
    }
  )
  @IsNotEmpty({ message: 'Field "$property" must not be empty' })
  @IsString({ message: 'Field "$property" must be a string' })
  @Trim()
  public shortDescription: string;

  @Length(POST_VALIDATION_CONSTRAINTS.CONTENT.MIN_LENGTH, POST_VALIDATION_CONSTRAINTS.CONTENT.MAX_LENGTH, {
    message: 'Field "$property" must be between $constraint1 and $constraint2 characters',
  })
  @IsNotEmpty({ message: 'Field "$property" must not be empty' })
  @IsString({ message: 'Field "$property" must be a string' })
  @Trim()
  public content: string;

  @IsMongoId({ message: 'Field "$property" must be an ObjectId' })
  @IsNotEmpty({ message: 'Field "$property" must not be empty' })
  @IsString({ message: 'Field "$property" must be a string' })
  @Trim()
  public blogId: string;
}
