import { IsOptional, IsString, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class PaginationQueryDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  @Type(() => Number)
  page?: number = 1;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Type(() => Number)
  limit?: number = 10;

  // 排序字段：比如 createAt / id
  @IsOptional()
  @IsString()
  sortBy?: string = 'id';

  // 排序方向：ASC / DESC
  @IsOptional()
  @IsString()
  sortOrder?: 'ASC' | 'DESC' = 'DESC';

  // 通用搜索关键词
  @IsOptional()
  @IsString()
  keyword?: string;
}
