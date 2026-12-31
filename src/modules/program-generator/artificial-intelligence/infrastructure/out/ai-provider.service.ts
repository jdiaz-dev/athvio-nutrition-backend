import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { ZodType } from 'zod';
import { zodResponseFormat } from 'openai/helpers/zod';
import { ErrorAIProvider } from 'src/modules/program-generator/artificial-intelligence/infrastructure/out/ai-provider-errors.enum';
import { LayersServer } from 'src/shared/enums/project';
import { AthvioLoggerService } from 'src/shared/infrastructure/observability/athvio-logger.service';

@Injectable()
export class AIproviderService {
  private openai: OpenAI;
  constructor(
    private readonly configService: ConfigService,
    private readonly logger: AthvioLoggerService,
  ) {
    this.openai = new OpenAI({
      apiKey: this.configService.getOrThrow<string>('gptProvider.gptSecretKey'),
    });
  }

  private addTripleQuotes(prompt: string): string {
    return prompt
      .split('.')
      .map((sentence) => `"""${sentence}"""`)
      .join('.');
  }
  async chatCompletion<T>(prompt: string, schemaPrompt: ZodType<T>): Promise<T> {
    const quotedPrompt = this.addTripleQuotes(prompt);

    if (process.env.NODE_ENV === 'development') console.log(quotedPrompt);

    try {
      const res = await this.openai.chat.completions.create({
        messages: [
          {
            role: 'assistant',
            content: `
              - Eres un asistente experto en nutrición. Debes ayudar a otro nutricionista a evaluar a sus pacientes.
              - El paciente padece estas enfermedades: cáncer, diabetes.
              - La causa raiz de las enfermedades mencionadas es: parásitos, hongos.
              - Cuando el nutricionista te solicite un plan nutricional, debes seguir todas las instrucciones entre comillas triples.
            `,
          },
          {
            role: 'developer',
            content: `"""Debes cumplir con las siguientes indicaciones de forma precisa:""". ${quotedPrompt}`,
          },
        ],
        model: 'gpt-4.1', //posible migration to gpt-4.1 //legacy: gpt-4o
        response_format: zodResponseFormat(schemaPrompt, 'nutri_response'),
      });

      const resParsed = JSON.parse(res.choices[0].message.content);
      return resParsed as T;
    } catch (error: unknown) {
      this.logger.error({ layer: LayersServer.INFRAESTRUCTURE, message: (error as Error).message, error });
      throw new InternalServerErrorException(ErrorAIProvider.IA_PROVIDER);
    }
  }
  async chatCompletionForTherapist<T>(prompt: string, schemaPrompt: ZodType<T>): Promise<T> {

    if (process.env.NODE_ENV === 'development') console.log(prompt);

    try {
      const res = await this.openai.chat.completions.create({
        messages: [
          {
            role: 'assistant',
            content: `
              - Eres un investigador experto en terapias naturales.
            `,
          },
          {
            role: 'developer',
            content: `"""Debes cumplir con las siguientes indicaciones de forma precisa:""". ${prompt}`,
          },
        ],
        model: 'gpt-4.1', //posible migration to gpt-4.1 //legacy: gpt-4o
        response_format: zodResponseFormat(schemaPrompt, 'nutri_response'),
      });

      const resParsed = JSON.parse(res.choices[0].message.content);
      return resParsed as T;
    } catch (error: unknown) {
      this.logger.error({ layer: LayersServer.INFRAESTRUCTURE, message: (error as Error).message, error });
      throw new InternalServerErrorException(ErrorAIProvider.IA_PROVIDER);
    }
  }
}
