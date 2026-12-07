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
    {
      id: 'five-courses',
      text: '五门课各自成为能开的一门课——AI 编程、AI 创意、AI 写作、AI 办公、生产实习，都有案例、有课时、有作业入口。四门课（编程、创意、写作、办公）给实训基地开；生产实习班就是浙理工微专业那个班，课与档案要经得起学校那一侧验收。',
    },
    {
      id: 'cases',
      text: '每门课的案例都是「AI 能做、做好却要人来掌控」的那一类，且来自真实项目：编程取游戏部门、创意取小说部门、办公取秘书处、写作练叙事、生产实习做验证型任务。案例定不下来的课不算成课。',
    },
    {
      id: 'classes',
      text: '每个班有班委（班助、班长、副班长、事务委员）和固定节奏：每周一次研讨，试课与交作业按周跑，链条从班长副班长先试往下一轮学员延伸。',
    },
    {
      id: 'works',
      text: '学员的作品能公开拿到外部批评——不在这门课上的老师、读者、观众都能给出明确意见，反馈回到课时与案例里。',
    },
    {
      id: 'internship',
      text: '生产实习四周一轮跑完：工作章程与工作档案成稿、结课后交浙理工、优秀作业转成案例，这一轮就是浙理工微专业的交付；跑完一轮后按同一套标准化成常设课。',
    },
    {
      id: 'assets',
      text: '课越上越厚：教学视频与优秀作业沉淀成课程资产，评审后回到课堂 Lite 给下一轮学员用。',
    },
  ],
}

export default objective
