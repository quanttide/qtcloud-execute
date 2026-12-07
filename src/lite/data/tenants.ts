import type { Tenant } from '../src/models/okr'

/**
 * 租户：执行档案按主体分开的几棵树，id 与正本目录名一致（data/profile/<id>/）。
 * 顺序即页面上的先后。一个租户不必有公司级目标——量潮课堂的目标还没写，
 * 它的班级目标就是这棵树的根。
 */
const tenants: Tenant[] = [
  { id: 'quanttide-tech', name: '量潮科技' },
  { id: 'quanttide-class', name: '量潮课堂' },
]

export default tenants
