/*Output DTO для получения данных пользователя при предоставлении AT.*/
export class GetAuthUserDataByAccessTokenOutputDTO {
  userId: string;
  login: string;
  email: string;
}
