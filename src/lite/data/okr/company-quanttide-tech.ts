import type { Objective } from '../../src/models/okr'

// 正本：data/profile/quanttide-tech/index.md（公司级，由各业务汇总）
// 公司级的 id 就是租户 id，页面上拿它接租户名
const objective: Objective = {
  id: 'quanttide-tech',
  tenant: 'quanttide-tech',
  level: 'company',
  rank: 1,
  name: '量潮科技',
  goal: '从项目制转型产品制，通过自研平台完成平台化的转型。',
  keyResults: [
    // id 与对应业务目标的 id 一致，一条关键结果就是一条业务线的入口
    { id: 'qtdata', text: '量潮数据业务通过平台完成流程并接新单' },
    { id: 'qtclass', text: '量潮课堂实现人才培养体系的收支平衡' },
    { id: 'qtcloud', text: '逐渐成长为公司的主营业务' },
  ],
}

export default objective
