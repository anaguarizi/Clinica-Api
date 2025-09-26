import * as Joi from 'joi';

export function envConfig() {
  return Joi.object({
    DB_HOST: Joi.string().required().messages({
      'any.required': 'O host do banco de dados (DB_HOST) é obrigatório',
      'string.empty': 'O DB_HOST não pode estar vazio',
    }),
    DB_PORT: Joi.number().default(3306).messages({
      'number.base': 'A porta do banco de dados (DB_PORT) deve ser um número',
    }),
    DB_USERNAME: Joi.string().required().messages({
      'any.required': 'O usuário do banco (DB_USERNAME) é obrigatório',
      'string.empty': 'O DB_USERNAME não pode estar vazio',
    }),
    DB_PASSWORD: Joi.string().required().messages({
      'any.required': 'A senha do banco (DB_PASSWORD) é obrigatória',
      'string.empty': 'O DB_PASSWORD não pode estar vazio',
    }),
    DB_NAME: Joi.string().required().messages({
      'any.required': 'O nome do banco (DB_NAME) é obrigatório',
      'string.empty': 'O DB_NAME não pode estar vazio',
    }),
    API_PORT: Joi.number().required().messages({
      'any.required': 'A senha do banco (DB_PASSWORD) é obrigatória',
      'number.base': 'A porta da API (API_PORT) deve ser um número',
    }),
  });
}
