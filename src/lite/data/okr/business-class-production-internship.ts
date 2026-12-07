import type { Objective } from '../../src/models/okr'

// 正本：data/profile/quanttide-class/production-internship/index.md
// 生产实习班与 AI 创意班同属量潮课堂，是课堂目标下并列的两级
const objective: Objective = {
  id: 'production-internship',
  level: 'business',
  parent: 'quanttide-class',
  rank: 2,
  name: '生产实习班',
  goal: '生产实习班就是浙理工微专业这个班：四周一轮跑完，结课后交得出学校要的章程与评分表，同时标准化成量潮课堂上一门可复用的课——任务以验证为主。',
  keyResults: [
    {
      id: 'weeks',
      text: '四周按周推进，每周有任务清单；第一周四个产品测评（量潮数据、课堂、云、咨询 Lite）收齐文字或视频稿。',
    },
    {
      id: 'charter',
      text: '工作章程（怎么打分、怎么结课）与工作档案（评分表，结课后交浙理工）成稿。',
    },
    {
      id: 'brain',
      text: '班级第二大脑建起来：工作档案登记信息、交作业入口，与 AI 编程课同构。',
    },
    {
      id: 'cases',
      text: '优秀作业经学员协商后作为课程案例，在自媒体与官网展示。',
    },
    {
      id: 'certificate',
      text: '结课后按制度发一个月左右的短期实习证明，并从学员中选拔长期实习。',
    },
  ],
}

export default objective
