import type { Objective } from '../../src/models/okr'

// 正本：data/profile/quanttide-class/vibe-creating/index.md
// AI 创意班是量潮课堂目标下的一级：课堂定方向，班级定结果
const objective: Objective = {
  id: 'vibe-creating',
  level: 'business',
  parent: 'quanttide-class',
  rank: 1,
  name: 'AI 创意班',
  goal: '创意班形成稳定的试课与交作业节奏，用一条完整的链条把班活跃起来。',
  keyResults: [
    { id: 'org', text: '班助、班长、副班长各到位' },
    { id: 'chain', text: '试课作品转成对外招生材料' },
    { id: 'learner', text: '第二个入门学员到班' },
    { id: 'feedback', text: '收集 1/3 个有效读者反馈' },
  ],
}

export default objective
