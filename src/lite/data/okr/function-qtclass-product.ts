import type { Objective } from '../../src/models/okr'

// 正本：data/profile/quanttide-tech/qtclass/product.md（职能级，细分自量潮课堂业务级 OKR）
const objective: Objective = {
  id: 'qtclass-product',
  level: 'function',
  rank: 2,
  name: '量潮课堂 · 产研',
  parent: 'qtclass',
  goal: '课堂从「只有学习方案（内容）」补成能承接学员功能需求的产品。',
  keyResults: [
    {
      id: 'P1',
      text: '报名、学生反馈、学习管理、交作业四项功能在课堂可用',
      derivesFrom: ['features'],
    },
    {
      id: 'P2',
      text: 'Lite 呈现课程对应的班级信息、Site 呈现各班级招新',
      derivesFrom: ['base', 'university'],
    },
    {
      id: 'P3',
      text: '课堂信息板收敛成一个（课时组装成课程、任务组装成项目），原型用真实数据检验过',
      derivesFrom: ['base'],
    },
  ],
}

export default objective
