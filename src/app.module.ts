import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DbModule } from './db/db.module';
import { PullRequestModule } from './pull-request/pull-request.module';

@Module({
  imports: [DbModule, PullRequestModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
