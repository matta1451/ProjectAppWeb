export interface ResponseInterface<T> {
    isSuccess: boolean;
    message?: string;
    data?: T
}