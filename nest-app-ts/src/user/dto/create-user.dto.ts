import { IsNotEmpty, IsString, IsOptional, IsArray, ArrayMinSize } from "class-validator";

export class CreateUserDto {
  @IsNotEmpty()
  @IsString()
  account: string;

  @IsNotEmpty()
  @IsString()
  password: string;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  // 传权限id数组，给用户绑定权限
  roles?: string[];
}
