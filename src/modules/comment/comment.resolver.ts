import { Resolver, Mutation, Args, ID } from '@nestjs/graphql';
import { CommentService } from './comment.service';
import { Comment } from './models/comment.model';

@Resolver(() => Comment)
export class CommentResolver {
  constructor(private readonly commentService: CommentService) {}

  @Mutation(() => Comment)
  addComment(
    @Args('feedbackId', { type: () => ID }) feedbackId: string,
    @Args('authorId', { type: () => ID }) authorId: string,
    @Args('content') content: string,
  ) {
    return this.commentService.addComment({ feedbackId, authorId, content });
  }
}
