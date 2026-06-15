import { registerEnumType } from '@nestjs/graphql';

export enum FeedbackCategory {
  BUG = 'BUG',
  FEATURE_REQUEST = 'FEATURE_REQUEST',
  UX_ISSUE = 'UX_ISSUE',
  OTHER = 'OTHER',
}

registerEnumType(FeedbackCategory, { name: 'FeedbackCategory' });
