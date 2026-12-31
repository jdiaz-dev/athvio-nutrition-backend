import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { SharedModule } from 'src/shared/shared.module';
import { MailModule } from 'src/modules/mail/mail.module';
import { GraphqlModule } from 'src/shared/infrastructure/graphql.module';
import { SecurityModule } from 'src/shared/infrastructure/security.module';
import { PatientsSubDomainsModule } from 'src/modules/patients/patient-subdomains.module';
import { ProfessionalSubDomainsModule } from 'src/modules/professionals/professional-subdomains.module';
import { ObservabilityModule } from 'src/shared/infrastructure/observability/observability.module';
import { BackofficeSubDomainsModule } from 'src/modules/backoffice/backoffice-subdomains.module';
import { getEnvironmentVariables, validateEnvironmentVariables } from 'src/shared/infrastructure/configuration';
import { AuthSubDomainsModule } from 'src/modules/auth/auth-subdomains.module';
import { AsyncLocalStorage } from 'node:async_hooks';
import { randomUUIDv7 } from 'node:crypto';
import { Trazability } from 'src/shared/types';
import { OnboardingModule } from 'src/modules/onboarding/onboarding.module';
import { HealthSubDomainsModule } from 'src/modules/health/health-subdomains.module';
import { MongoDbModule } from 'src/shared/infrastructure/mongodb.module';
import { PostgreSqlModule } from 'src/shared/infrastructure/postgresql.module';

// import { ProgramGeneratorDomainsModule } from 'src/modules/program-generator/program-generator-domains.module';
import { HealthCheckController } from 'src/health-check.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [getEnvironmentVariables],
      validate: validateEnvironmentVariables,
    }),
    SharedModule,
    MongoDbModule,
    PostgreSqlModule,
    SecurityModule,
    GraphqlModule,
    ObservabilityModule,

    MailModule,

    AuthSubDomainsModule,
    OnboardingModule,
    HealthSubDomainsModule,
    ProfessionalSubDomainsModule,
    PatientsSubDomainsModule,
    BackofficeSubDomainsModule,
    // ProgramGeneratorDomainsModule,
  ],
  controllers: [HealthCheckController],
})
export class AppModule implements NestModule {
  constructor(private readonly als: AsyncLocalStorage<Trazability>) {}

  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply((_req: any, _res: any, next: any) => {
        const store = {
          traceId: randomUUIDv7(),
        };
        this.als.run(store, () => next());
      })
      .forRoutes('*');
  }
}
