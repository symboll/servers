export enum ActionEnum {
  LIST = 'list',
  ADD = 'add',
  EDIT = 'edit',
  DELETE = 'delete',
  EXPORT = 'export',
  IMPORT = 'import',
}

// 中文映射，给前端渲染
export const ActionLabel: Record<ActionEnum, string> = {
  [ActionEnum.LIST]: '列表查询',
  [ActionEnum.ADD]: '新增',
  [ActionEnum.EDIT]: '编辑',
  [ActionEnum.DELETE]: '删除',
  [ActionEnum.EXPORT]: '导出',
  [ActionEnum.IMPORT]: '导入',
};
