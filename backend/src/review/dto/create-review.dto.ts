import { IsInt, IsString, Max, MaxLength, Min } from "class-validator";

export class CreateReviewDto {
    @IsString()
    @MaxLength(400)
    text!: string;
    @IsInt()
    @Min(1)
    @Max(5)
    point!: number;
}
