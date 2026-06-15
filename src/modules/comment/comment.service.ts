import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { AddCommentInput } from './dto/add-comment.input';

@Injectable()
export class CommentService {
  constructor(private readonly prisma: PrismaService) {}

  async addComment(input: AddCommentInput) {
    const feedback = await this.prisma.feedback.findUnique({
      where: { id: input.feedbackId },
    });
    if (!feedback) throw new NotFoundException(`Feedback ${input.feedbackId} not found`);

    return this.prisma.comment.create({
      data: {
        content: input.content,
        authorId: input.authorId,
        feedbackId: input.feedbackId,
      },
      include: { author: true },
    });
  }
}
