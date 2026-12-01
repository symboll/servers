import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn } from 'typeorm';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, comment: '商品SKU编码' })
  sku: string;

  @Column({ length: 128, comment: '商品名称' })
  name: string;

  @Column('text', { nullable: true, comment: '商品描述' })
  description: string;

  @Column('decimal', { precision: 10, scale: 2, comment: '售价' })
  price: number;

  @Column('decimal', { precision: 10, scale: 2, nullable: true, comment: '成本价' })
  costPrice: number;

  @Column({ default: 0, comment: '库存' })
  stock: number;

  @Column({ nullable: true, comment: '分类ID' })
  categoryId: number;

  @Column({ nullable: true, comment: '商品图片地址' })
  image: string;

  @Column({ default: true, comment: '是否上架' })
  isOnSale: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date | null;
}

