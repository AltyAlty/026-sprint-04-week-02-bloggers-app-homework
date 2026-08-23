import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';
/*Кастомный декоратор, устанавливающий метаданные, который указывают должна ли пропускаться проверка авторизации для
контроллера или метода контроллера.*/
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
