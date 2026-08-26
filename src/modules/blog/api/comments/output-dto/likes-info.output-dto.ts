import { CommentLikeStatusOutputDTO } from './comment-like-status.output-dto';

/*Output DTO для данных о лайках комментария.*/
export class LikesInfoOutputDTO {
  public likesCount: number;
  public dislikesCount: number;
  public myStatus: CommentLikeStatusOutputDTO;
}
