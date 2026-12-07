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
    {
      id: 'workshop',
      text: '以这个数据处理订单为案例，建立一个结构冲刷量潮数据的工作流程，为量潮数据业务建立这个工作模式：创始人担任客户、公司担任平台维护方、实训基地担任执行方。',
    },
  ],
}

export default objective
