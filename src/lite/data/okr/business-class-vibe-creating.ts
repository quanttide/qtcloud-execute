import type { Objective } from '../../src/models/okr'

// 正本：data/profile/quanttide-class/vibe-creating/index.md
// AI 创意班是量潮课堂租户下的一棵树根：课堂自己的目标还没写，班级先各自定结果
const objective: Objective = {
  id: 'vibe-creating',
  tenant: 'quanttide-class',
  level: 'business',
  rank: 1,
  name: 'AI 创意班',
  goal: '创意班形成稳定的试课与交作业节奏，用一条完整的链条把班活跃起来。',
  keyResults: [
    {
      id: 'org',
      text: '班级组织架构落定：班助、班长、副班长各就其位，班级事务有人负责。',
    },
    {
      id: 'chain',
      text: '一条完整链条跑通：班长与副班长默认先试课，试课积累作品，作品发多了外部招生就变容易——各班之间由此形成先试的链条。',
    },
    {
      id: 'learner',
      text: '第二个入门学员到班；招生不必走外部，内部即可。',
    },
    {
      id: 'feedback',
      text: '收集 1/3 个有效读者反馈。',
    },
  ],
}

export default objective
