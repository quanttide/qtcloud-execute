import type { Objective } from '../../src/models/okr'

// 正本：data/profile/quanttide-tech/qtclass/learn.md（职能级，细分自量潮课堂业务级 OKR）
// 关键结果后的「——业务级「…」的细分」是引注，不搬进数据
const objective: Objective = {
  id: 'qtclass-learn',
  level: 'function',
  rank: 1,
  name: '量潮课堂 · 学习',
  parent: 'qtclass',
  goal: '学员与班级这条线在两个场景里跑通：编程、创意、写作、办公四门课给实训基地开，生产实习就是浙理工微专业那个班。五门课按轮次开起课来，学员按周上课、交作业，付费学员能走完报名与收款确认。',
  keyResults: [
    {
      id: 'L1',
      text: '五门课各完成一轮开课并结课——编程、创意、写作、办公、生产实习',
    },
    {
      id: 'L2',
      text: '学员按周交作业、结课时拿得出作品',
    },
    {
      id: 'L3',
      text: '付费学员走完报名 + 收款确认',
    },
  ],
}

export default objective
