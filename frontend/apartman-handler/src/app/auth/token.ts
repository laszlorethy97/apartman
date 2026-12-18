export interface Token {
    userId: number;
    roles: string[];
    iat: number;
    exp: number;
}