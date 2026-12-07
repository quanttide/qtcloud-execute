import type { Objective } from '../../src/models/okr'

// 正本：data/profile/quanttide-tech/qtdata/index.md
// 公司级关键结果 qtdata 就是这条业务线的入口
const objective: Objective = {
  id: 'qtdata',
  level: 'business',
  rank: 1,
  name: '量潮数据',
  parent: 'quanttide-tech',
  goal: '量潮数据业务通过平台完成流程并接新单。',
  keyResults: [
    { id: 'order', text: '一笔真实数据处理订单在平台上跑完' },
    { id: 'model', text: '客户、平台、执行三方分工写进工作流程并跑过一遍' },
  ],
}

export default objective
