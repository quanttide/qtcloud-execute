import type { Objective } from '../../src/models/okr'

// 正本：data/profile/quanttide-tech/qtclass/learn.md（职能级，细分自量潮课堂业务级 OKR）
const objective: Objective = {
  id: 'qtclass-learn',
  level: 'function',
  rank: 1,
  name: '量潮课堂 · 学习',
  parent: 'qtclass',
  goal: '学员与班级这条线在实训基地与校企合作场景里跑通：三个班按轮次开起课来，付费学员能走完报名与收款确认。',
  keyResults: [
    {
      id: 'L1',
      text: '编程班、创意班、办公班各完成一轮开课',
      derivesFrom: ['base', 'university'],
    },
    {
      id: 'L2',
      text: '付费学员走完报名 + 收款确认的完整流程',
      derivesFrom: ['paid'],
    },
    {
      id: 'L3',
      text: '生产实习与 AI 编程按日程开班并结课',
      derivesFrom: ['base'],
    },
  ],
}

export default objective
