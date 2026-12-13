import { Module, forwardRef } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ProfessionalOnboardingResolver } from 'src/modules/auth/auth/infrastructure/in/web/professional-onboarding.resolver';
import { JwtStrategy } from 'src/modules/auth/auth/infrastructure/in/web/strategies/jwt.strategy';
import { LocalStrategy } from 'src/modules/auth/auth/infrastructure/in/web/strategies/local.strategy';
import { UsersModule } from 'src/modules/auth/users/users.module';

import { AuthenticationService } from './application/services/authentication.service';
import { SignUpProfessionalService } from 'src/modules/auth/auth/application/services/sign-up-professional.service';
import { ProfessionalsModule } from 'src/modules/professionals/professionals/professionals.module';
import { PatientsModule } from 'src/modules/patients/patients/patients.module';
import { AuthorizationService } from 'src/modules/auth/auth/application/services/authorization.service';
import { SignUpPatientManagerService } from 'src/modules/auth/auth/application/services/sign-up-patient-manager.service';
import { PatientOnboardingMobileResolver } from 'src/modules/auth/auth/infrastructure/in/mobile/patient-onboarding-mobile.resolver';
import { PatientOnboardingWebResolver } from 'src/modules/auth/auth/infrastructure/in/web/patient-onboarding-web.resolver';
import { MobileWebAuthenticationResolver } from 'src/modules/auth/auth/infrastructure/in/mobile-web-authentication.resolver';
import { OnboardingModule } from 'src/modules/onboarding/onboarding.module';
import { WorkFlowStreamAuditModule } from 'src/modules/backoffice/work-steram-audit/work-flow-stream-audit.module';
import { GoogleVerifierService } from 'src/modules/auth/auth/application/services/google-verifier.service';
import { AuthorizationModulesService } from 'src/modules/auth/auth/application/services/authorization-modules.service';

const exportedServices = [SignUpPatientManagerService, AuthorizationService, AuthorizationModulesService];

const services = [
  AuthenticationService,
  LocalStrategy,
  JwtStrategy,
  SignUpProfessionalService,
  GoogleVerifierService,
  ...exportedServices,
];

const resolvers = [
  ProfessionalOnboardingResolver,
  PatientOnboardingWebResolver,
  PatientOnboardingMobileResolver,
  MobileWebAuthenticationResolver,
];

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'local' }),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow<string>('SIGN_TOKEN'),
      }),
    }),
    forwardRef(() => UsersModule),
    forwardRef(() => ProfessionalsModule),
    forwardRef(() => PatientsModule),
    forwardRef(() => OnboardingModule),
    WorkFlowStreamAuditModule,
  ],
  providers: [...services, ...resolvers],
  exports: [...exportedServices],
})
export class AuthModule {}
