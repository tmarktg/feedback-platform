import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { join } from 'path';
import { PrismaModule } from './prisma/prisma.module';
import { TeamModule } from './modules/team/team.module';
import { FeatureModule } from './modules/feature/feature.module';
import { FeedbackModule } from './modules/feedback/feedback.module';
import { CommentModule } from './modules/comment/comment.module';
import { UserModule } from './modules/user/user.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      playground: true,
      introspection: true,
    }),
    EventEmitterModule.forRoot(),
    PrismaModule,
    TeamModule,
    FeatureModule,
    FeedbackModule,
    CommentModule,
    UserModule,
  ],
})
export class AppModule {}
