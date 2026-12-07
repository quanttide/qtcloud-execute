import type { Objective } from '../../src/models/okr'

// 正本：data/profile/quanttide-tech/index.md（公司级，只写各业务的位置判断，与业务级去重）
// 公司级的 id 就是租户 id，页面上拿它接租户名
const objective: Objective = {
  id: 'quanttide-tech',
  tenant: 'quanttide-tech',
  level: 'company',
  rank: 1,
  name: '量潮科技',
  goal: '从项目制转型产品制，通过自研平台完成平台化的转型。',
  keyResults: [
    { id: 'qtdata', text: '靠平台接单，不靠人力堆人头' },
    { id: 'qtclass', text: '课自己开、钱自己收，收支平衡' },
    { id: 'qtcloud', text: '成为公司的主营业务' },
  ],
}

export default objective
