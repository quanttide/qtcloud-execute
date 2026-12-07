import type { Objective } from '../../src/models/okr'

// 正本：data/profile/quanttide-tech/qtclass/index.md
const objective: Objective = {
  id: 'qtclass',
  level: 'business',
  rank: 2,
  name: '量潮课堂',
  parent: 'quanttide-tech',
  goal: '量潮课堂实现人才培养体系的收支平衡。',
  keyResults: [
    {
      id: 'five-courses',
      text: '五门课按轮次开起来：按周上课、按周交作业，结课时学员拿得出作品。',
    },
    {
      id: 'base',
      text: '产品在实训基地能用——判据是编程、创意、写作、办公四门课各开完一轮，基地那边不需要我们的人在现场救场。',
    },
    {
      id: 'university',
      text: '能在浙理工校企合作用——判据是生产实习班（浙理工微专业）开完一轮并结课，学校认这套章程与评分表。',
    },
    {
      id: 'paid',
      text: '付费报名与收款确认流程跑通——有学员走完报名并付款到账。',
    },
  ],
}

export default objective
