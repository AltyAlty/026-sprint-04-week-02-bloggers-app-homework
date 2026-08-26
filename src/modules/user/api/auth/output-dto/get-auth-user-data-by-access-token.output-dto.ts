/*Output DTO для получения данных пользователя при предоставлении AT.*/
export class GetAuthUserDataByAccessTokenOutputDTO {
  public userId: string;
  public login: string;
  public email: string;
}
