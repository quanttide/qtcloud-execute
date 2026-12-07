import type { Objective } from '../../src/models/okr'

// 正本：data/profile/quanttide-tech/qtcloud/index.md
const objective: Objective = {
  id: 'qtcloud',
  level: 'business',
  rank: 3,
  name: '量潮云',
  parent: 'quanttide-tech',
  goal: '逐渐成长为公司的主营业务。',
  keyResults: [
    { id: 'media-launch', text: '媒体云从原型变成生产可用上线' },
    { id: 'media-customer', text: '媒体云拿到第一个外部付费客户' },
    { id: 'execute-launch', text: '执行云从原型变成生产可用上线' },
    { id: 'execute-customer', text: '执行云拿到第一个外部付费客户' },
  ],
}

export default objective
