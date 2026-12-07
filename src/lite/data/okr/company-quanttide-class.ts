import type { Objective } from '../../src/models/okr'

// 正本：data/profile/quanttide-class/index.md（租户自己的目标与关键结果）
const objective: Objective = {
  id: 'quanttide-class',
  tenant: 'quanttide-class',
  level: 'company',
  rank: 1,
  name: '量潮课堂',
  goal: '五门课都开得起来、跑得下去：每门课有挑得准的案例和照着能做的课时，每个班每周按节奏往前走，学员做出来的东西能拿出去被人评。',
  keyResults: [
    { id: 'cases', text: '五门课各有定稿案例与课时' },
    { id: 'cases-real', text: '每门课的案例都取自真实项目，且 AI 做得了、做好要人掌控' },
    { id: 'classes', text: '五个班各自每周跑一次研讨，试课与交作业按周' },
    { id: 'critique', text: '学员作品拿到课堂外的批评，反馈落回课时' },
    { id: 'assets', text: '课程资产（教学视频、优秀作业）评审后进课堂 Lite' },
  ],
}

export default objective
