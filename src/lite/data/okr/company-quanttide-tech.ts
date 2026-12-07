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
    // id 与对应业务目标的 id 一致，一条关键结果就是一条业务线的入口
    {
      id: 'qtdata',
      text: '通过平台完成流程并接新单',
      detail:
        '以一笔真实的数据处理订单跑通「创始人担任客户、公司担任平台维护方、实训基地担任执行方」的工作模式，数据业务靠平台接单，不靠人力堆人头。',
    },
    {
      id: 'qtclass',
      text: '人才培养体系自己养自己',
      detail: '课自己开、钱自己收，收支平衡，成为公司的人才入口而不是成本中心。',
    },
    // 量潮云这条的分解就是下两级的关键结果，这里不再重写一遍
    { id: 'qtcloud', text: '逐渐成长为公司的主营业务' },
  ],
}

export default objective
