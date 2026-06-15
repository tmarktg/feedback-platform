export class FeedbackSubmittedEvent {
  constructor(
    public readonly feedbackId: string,
    public readonly content: string,
  ) {}
}
