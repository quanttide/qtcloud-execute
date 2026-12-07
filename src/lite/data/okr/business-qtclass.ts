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
    { id: 'base', text: '产品在实训基地能用' },
    { id: 'university', text: '能在浙理工校企合作用' },
    { id: 'paid', text: '付费报名与收款确认流程跑通' },
    {
      id: 'features',
      text: '报名、学生反馈、学习管理、交作业四项功能在课堂可用',
    },
  ],
}

export default objective
