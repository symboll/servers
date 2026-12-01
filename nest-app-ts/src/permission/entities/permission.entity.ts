import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, Unique } from 'typeorm';
import { ActionEnum } from '../../common/enums/action.enum.js';

@Entity('permission')
@Unique(['moduleKey', 'actionKey']) // 同一个模块标识+动作不能重复
export class Permission {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /**
   * 模块字符串，直接写英文标识
   * user / storage / agent / media-meeting / network
   */
  @Column({ comment: '模块标识' })
  moduleKey: string;

  @Column({
    type: 'enum',
    enum: ActionEnum,
    comment: '操作动作'
  })
  actionKey: ActionEnum;

  /**
   * 完整权限码，鉴权用 user:list
   */
  @Column({ comment: '权限code' })
  code: string;

  @Column({ nullable: true, comment: '备注' })
  remark: string;

  @CreateDateColumn()
  createAt: Date;
  @UpdateDateColumn()
  updateAt: Date;
}

