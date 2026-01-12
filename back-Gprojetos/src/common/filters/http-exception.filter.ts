import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest();
    const response = ctx.getResponse<Response>();

    console.log('🚨 [HttpExceptionFilter] Exceção capturada:', {
      method: request.method,
      url: request.url,
      exception: exception instanceof Error ? exception.message : 'Unknown error',
    });

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Erro interno do servidor';
    let errors: Record<string, string> | undefined;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      console.log('📝 [HttpExceptionFilter] Status HTTP:', status);
      console.log('📝 [HttpExceptionFilter] Resposta da exceção:', exceptionResponse);

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (typeof exceptionResponse === 'object') {
        const responseObj = exceptionResponse as any;
        message = responseObj.message || message;
        errors = responseObj.errors;
        
        // Se for um array de mensagens (erro de validação), pegar a primeira
        if (Array.isArray(message)) {
          message = message[0] || 'Erro de validação';
        }
        
        console.log('📝 [HttpExceptionFilter] Mensagem final:', message);
        console.log('📝 [HttpExceptionFilter] Erros detalhados:', errors);
      }
    } else {
      console.error('❌ [HttpExceptionFilter] Exceção não tratada:', exception);
    }

    const errorResponse = {
      status: 'error',
      message,
      errors,
    };

    console.log('📤 [HttpExceptionFilter] Enviando resposta de erro:', errorResponse);
    response.status(status).json(errorResponse);
  }
}

