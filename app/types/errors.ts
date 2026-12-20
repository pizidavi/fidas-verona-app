export abstract class AppError extends Error {}

export class InternalApplicationError extends AppError {
  constructor() {
    super('errors:internalApplicationError');
  }
}
