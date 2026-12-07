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
    { id: 'five-courses', text: '五门课各开出第一轮，按周上课交作业' },
    { id: 'base', text: '四门课在基地各开完一轮，全程无我方人员在场救场' },
    { id: 'university', text: '生产实习班在浙理工开完一轮，学校接收章程与评分表' },
    { id: 'paid', text: '有学员走完报名并付款到账' },
  ],
}

export default objective
