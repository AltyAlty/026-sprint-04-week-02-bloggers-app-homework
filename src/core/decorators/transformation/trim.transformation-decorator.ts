import { Transform } from 'class-transformer';

/*Кастомный декоратор, так как в библиотеке class-transformer нет своего встроенного декоратора "@Trim()".*/
export const Trim = () => Transform(({ value }: { value: string }): string => value?.trim());
