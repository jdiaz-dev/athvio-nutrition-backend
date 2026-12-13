import { Module } from '@nestjs/common';
import { TelemetryResolver } from 'src/modules/backoffice/telemetry/infrastructure/in/telemetry.resolver';

@Module({
  providers: [TelemetryResolver],
})
export class TelemetryModule {}
