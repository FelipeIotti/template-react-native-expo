export class AppError {
  status: number;
  message: string;
  errors?: string;

  constructor(error: {
    status: number;
    message?: string | null;
    errors?: string;
  }) {
    this.status = error?.status ?? 504;
    this.message = error?.message ?? "";
    this.errors = error?.errors;
  }

  toJSON() {
    return {
      status: this.status,
      message: this.message,
      errors: this.errors,
    };
  }
}
