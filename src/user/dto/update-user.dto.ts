import { PartialType } from "@nestjs/mapped-types";
import { CreateUserDto } from "./create-user.dto";
import { IsDate, MinDate } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class UpdateUserDto extends PartialType(
    class {
        phoneNo: CreateUserDto['phoneNo'];
        firstName: CreateUserDto['firstName'];
        lastName: CreateUserDto['lastName'];
    }
) {
    @ApiProperty({
        required: false
    })
    @IsDate()
    @MinDate(new Date(new Date().setFullYear(new Date().getFullYear() - 13)), {
        message: 'You must be at least 13 years old to register'
    })
    dob: Date;
}
