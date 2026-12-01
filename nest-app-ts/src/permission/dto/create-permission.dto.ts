import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ActionEnum } from "../../common/enums/action.enum.js";

export class CreatePermissionDto {
    @IsNotEmpty()
    @IsString()
    moduleKey: string;

    @IsNotEmpty()
    @IsEnum(ActionEnum, { message: 'actionKey 只能是 list / add / edit / delete / export / import' })
    actionKey: ActionEnum;


    @IsOptional()
    @IsString()
    remark?: string
}
