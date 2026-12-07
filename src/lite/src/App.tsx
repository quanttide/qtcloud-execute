import { objectivesOf } from './models/okr'
import type { Objective } from './models/okr'

const LEVELS = [
  { level: 'company', tag: '公司级', note: '定方向：由各业务的目标汇总而成。' },
  { level: 'business', tag: '业务级', note: '定结果：每条关键结果要能验收。' },
  {
    level: 'function',
    tag: '职能级',
    note: '做细分：把业务级关键结果在本职能里重写成要做成的事，不照搬上级原话。',
  },
] as const

function ObjectiveCard({ objective }: { objective: Objective }) {
  return (
    <article className="card">
      <h3 className="cardName">{objective.name}</h3>
      <p className="cardGoal">{objective.goal}</p>
      <ul className="krs">
        {objective.keyResults.map((keyResult) => (
          <li className="kr" key={keyResult.id}>
            <span className="krId">{keyResult.id}</span>
            <span>
              {keyResult.text}
              {keyResult.derivesFrom ? (
                <span className="krDerived">细分自：{keyResult.derivesFrom}</span>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function App() {
  return (
    <main className="page">
      <header className="masthead">
        <h1>量潮执行档案</h1>
        <p className="lede">
          三级目标：公司定方向，业务定结果，职能再把业务结果细分成这条线上要做成的事。
          上一级由下一级支撑，汇总方向单向。
        </p>
      </header>

      {LEVELS.map(({ level, tag, note }) => (
        <section className="level" key={level}>
          <div className="levelHead">
            <h2>{tag}</h2>
            <span className="levelTag">{objectivesOf(level).length} 组</span>
          </div>
          <p className="levelNote">{note}</p>
          <div className="cards">
            {objectivesOf(level).map((objective) => (
              <ObjectiveCard key={objective.id} objective={objective} />
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}
