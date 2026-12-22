export type FieldError = {
    field: string;
    message: string
}

export class AppError extends Error {
    constructor(
        public readonly status: number,
        public readonly code: string,
        message:string,
        public readonly fields?: FieldError[],
    ){
        super(message);
        this.name = "AppError";
    }
}