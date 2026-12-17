import { IsInt, IsString, Max, Min } from "class-validator";

export class GetReviewDto{
    @IsString()
    userName!: string;
    @IsInt()
    @Min(1)
    @Max(5)
    point!: number;
    @IsString()
    text!: string;
}
