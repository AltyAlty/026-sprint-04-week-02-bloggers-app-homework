import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';
import { normalizeEmail } from '../../../../../../core/utils/email/normalize-email.util';

/*Функция "IsEmailOrLogin()" - это фабрика декораторов, которая принимает необязательные настройки валидации, например,
кастомное сообщение об ошибке в формате "{ message: 'text' }".*/
export function IsEmailOrLogin(validationOptions?: ValidationOptions) {
  /*Возвращаем функцию-декоратор свойства. TS автоматически применит ее к какому-то свойству, если увидит декоратор
  "@IsEmailOrLogin()" рядом со свойством. TS передаст в эту функцию-декоратор прототип класса, а вторым параметром -
  имя свойства в виде строки.*/
  return function (object: object, propertyName: string) {
    /*Вызываем функцию "registerDecorator()", чтобы зарегистрировать кастомный валидационный декоратор свойства во
    внутреннем реестре библиотеки class-validator. В параметрах функции "registerDecorator()" конфигурируем объект с
    настройками этой функции.*/
    registerDecorator({
      /*Указываем уникальное имя декоратора для внутренней идентификации в библиотеке class-validator.*/
      name: 'isEmailOrLogin',
      /*Функция "registerDecorator()" требует, чтобы при вызове декоратора свойства в параметре "target" был не прототип
      класса, как этого требует TS, а сам класс. Поэтому указываем здесь "object.constructor", так как объект "object" -
      это прототип класса, а свойство "object.constructor" - это сам класс.*/
      target: object.constructor,
      /*Указываем имя свойства, которое валидируется.*/
      propertyName: propertyName,
      /*Передаем настройки (кастомное сообщение об ошибке), если были указаны.*/
      options: validationOptions,
      /*Настраиваем объект-валидатор с методом "validate()", который библиотека class-validator будет вызывать для
      проверки значения свойства.*/
      validator: {
        /*Метод "validate()" - это метод, используемый для валидации свойства, значение которого будет передано в
        параметр "value". Этот метод возвращает true, если валидация пройдена успешно, иначе - false.*/
        validate(value: any): boolean {
          /*Проверяем является ли значение свойства строкой.*/
          if (typeof value !== 'string') return false;
          /*Обрезаем пробелы по бокам в значении свойства.*/
          const trimmedValue: string = value.trim();
          /*Определяем, является ли значение свойства email.*/
          const isEmail: boolean = trimmedValue.includes('@') && trimmedValue.includes('.');

          /*Если значение свойства похоже на email, то валидируем его по правилам валидации email.*/
          if (isEmail) {
            /*Нормализуем email перед проверкой.*/
            const normalizedEmail: string = normalizeEmail(trimmedValue);
            /*Регулярное выражение для проверки формата email.*/
            const emailRegex: RegExp = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
            /*Валидируем значение свойства на формат email.*/
            return emailRegex.test(normalizedEmail);
          }

          /*Если значение свойства не похоже на email, то валидируем его по правилам валидации логина. Сначала проверяем
          длину значения свойства.*/
          if (trimmedValue.length < 3 || trimmedValue.length > 10) return false;
          /*Регулярное выражение для проверки формата логина.*/
          const loginRegex: RegExp = /^[a-zA-Z0-9_-]*$/;
          /*Валидируем значение свойства на формат логина.*/
          return loginRegex.test(trimmedValue);
        },
        /*Настраиваем так, чтобы возвращались разные сообщения об ошибках в зависимости является ли значение свойства
        логином или email.*/
        defaultMessage(args: ValidationArguments): string {
          /*Получаем значение свойства.*/
          const value: string = args.value as string;
          /*Определяем, является ли значение свойства email.*/
          const isEmail = value?.includes('@') && value?.includes('.');
          /*Возвращаем разные сообщения об ошибках в зависимости от того чем является значение свойства.*/
          if (isEmail) return 'Email is invalid';
          return 'Login must be between 3 and 10 characters and can contain only letters, numbers, underscores and hyphens';
        },
      },
    });
  };
}
