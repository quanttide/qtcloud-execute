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
    { id: 'P1', text: '报名、学生反馈、学习管理、交作业四类功能上线课堂' },
    { id: 'P2', text: 'Lite 呈现课程对应的班级信息' },
    { id: 'P3', text: 'Site 呈现各班级招新' },
    { id: 'P4', text: '课堂信息板收敛成一个，并用真实班级数据验过' },
  ],
}

export default objective
