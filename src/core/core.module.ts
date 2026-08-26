import { Module } from '@nestjs/common';
import { Argon2Service } from './security/cryptography/argon2.service';
import { BcryptService } from './security/cryptography/bcrypt.service';
import { NotificationModule } from './modules/notifications/notification.module';

/*Переиспользуемый модуль, предоставляющий общий функционал для всего приложения.*/
@Module({
  imports: [NotificationModule],
  providers: [Argon2Service, BcryptService],
  exports: [Argon2Service, BcryptService, NotificationModule],
})
export class CoreModule {}
