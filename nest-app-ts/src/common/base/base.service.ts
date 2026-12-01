import { Injectable, BadRequestException } from '@nestjs/common';
import { Repository, FindOptionsWhere, FindOptionsOrder, Like, FindOptionsRelations, ObjectLiteral } from 'typeorm';
import { PaginationQueryDto } from '../dto/pagination-query.dto.js';
import { PaginatedResponse } from '../types/paginated-response.js';

@Injectable()
export abstract class BaseService<T extends ObjectLiteral> {
  constructor(protected readonly repository: Repository<T>) { }

  async findAll(
    query: PaginationQueryDto,
    baseWhere: FindOptionsWhere<T> = {},
    searchFields: (keyof T)[] = [],
    relations: FindOptionsRelations<T> = {},
  ): Promise<PaginatedResponse<T>> {
    const { page = 1, limit = 10, sortBy = 'id', sortOrder = 'DESC', keyword } = query;

    let where: FindOptionsWhere<T> | FindOptionsWhere<T>[] = baseWhere;

    // 关键词搜索：baseWhere AND (field1 like xxx OR field2 like xxx)
    if (keyword && searchFields.length > 0) {
      where = searchFields.map((field) => ({
        ...baseWhere,
        [field]: Like(`%${keyword}%`),
      })) as FindOptionsWhere<T>[];
    }

    // 排序白名单校验，防止注入
    const validSortKeys = this.repository.metadata.columns.map((col) => col.propertyName);
    if (!validSortKeys.includes(sortBy)) {
      throw new BadRequestException('非法排序字段');
    }

    const order: FindOptionsOrder<T> = {
      [sortBy]: sortOrder,
    } as FindOptionsOrder<T>;

    const [data, total] = await this.repository.findAndCount({
      where,
      order,
      skip: (page - 1) * limit,
      take: limit,
      relations,
    });

    return {
      data,
      total,
      page,
      limit,
    };
  }
}
