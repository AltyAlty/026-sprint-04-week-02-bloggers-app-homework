import { Module } from '@nestjs/common';
import { Argon2Service } from './security/cryptography/argon2.service';
import { BcryptService } from './security/cryptography/bcrypt.service';
import { NotificationsModule } from './modules/notifications/notification.module';

/*Глобальный модуль, предоставляющий общий функционал для всего приложения.*/
@Module({
  imports: [NotificationsModule],
  providers: [Argon2Service, BcryptService],
  exports: [Argon2Service, BcryptService, NotificationsModule],
})
export class CoreModule {}
