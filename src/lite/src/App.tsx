import { childrenOf, objectiveById, objectivesOf } from './models/okr'
import type { KeyResult, Level, Objective } from './models/okr'

const LEVELS: Level[] = ['company', 'business', 'function']

const LEVEL_LABEL: Record<Level, string> = {
  company: '公司级',
  business: '业务级',
  function: '职能级',
}

const LEVEL_NOTE: Record<Level, string> = {
  company: '定方向：由各业务的目标汇总而成。',
  business: '定结果：每条关键结果要能验收。',
  function: '做细分：把业务级关键结果在本职能里重写成要做成的事，不照搬上级原话。',
}

/** 只比字，不比句号与空白：公司级关键结果与它对应业务目标的目标句本来就是同一句话 */
const bare = (text: string) => text.replace(/[。\s]/g, '')

function KeyResultRow({ keyResult }: { keyResult: KeyResult }) {
  return (
    <li className="kr">
      <p className="krLine">
        <span className="krText">{keyResult.text}</span>
        <span className="krId">{keyResult.id}</span>
      </p>
      {keyResult.derivesFrom?.length ? (
        <p className="krFrom">
          细分自
          {keyResult.derivesFrom.map((id) => (
            <span className="ref" key={id}>
              {id}
            </span>
          ))}
        </p>
      ) : null}
    </li>
  )
}

/** 公司级的一条关键结果就是一条业务线的入口：它下面直接接这条业务的目标与关键结果 */
function CompanyKeyResult({ keyResult }: { keyResult: KeyResult }) {
  const line = objectiveById(keyResult.id)
  return (
    <li className="kr kr--company">
      <p className="krLine">
        <span className="krText">{keyResult.text}</span>
        <span className="krId">{keyResult.id}</span>
      </p>
      {line ? (
        <ObjectiveBlock
          objective={line}
          hideGoal={bare(line.goal) === bare(keyResult.text)}
        />
      ) : null}
    </li>
  )
}

function ObjectiveBlock({
  objective,
  hideGoal = false,
}: {
  objective: Objective
  hideGoal?: boolean
}) {
  return (
    <article className={`node node--${objective.level}`}>
      <header className="nodeHead">
        <span className="badge">{LEVEL_LABEL[objective.level]}</span>
        <h2 className="nodeName">{objective.name}</h2>
      </header>
      {hideGoal ? null : <p className="nodeGoal">{objective.goal}</p>}
      <ul className="krs">
        {objective.keyResults.map((keyResult) =>
          objective.level === 'company' ? (
            <CompanyKeyResult key={keyResult.id} keyResult={keyResult} />
          ) : (
            <KeyResultRow key={keyResult.id} keyResult={keyResult} />
          ),
        )}
      </ul>
      {objective.level === 'business' && childrenOf(objective.id).length > 0 ? (
        <p className="split">细分到职能</p>
      ) : null}
      {objective.level === 'business'
        ? childrenOf(objective.id).map((child) => (
            <ObjectiveBlock key={child.id} objective={child} />
          ))
        : null}
    </article>
  )
}

export default function App() {
  return (
    <main className="page">
      <header className="masthead">
        <p className="eyebrow">执行档案</p>
        <h1>量潮执行档案</h1>
        <p className="lede">
          三级目标：公司定方向，业务定结果，职能再把业务结果细分成这条线上要做成的事。
          上一级由下一级支撑，汇总方向单向。
        </p>
        <ul className="legend">
          {LEVELS.map((level) => (
            <li className="legendItem" key={level}>
              <span className="badge">{LEVEL_LABEL[level]}</span>
              <span>{LEVEL_NOTE[level]}</span>
            </li>
          ))}
        </ul>
        <p className="tally">
          {LEVELS.map((level) => (
            <span className="tallyItem" key={level}>
              {LEVEL_LABEL[level]} {objectivesOf(level).length} 组
            </span>
          ))}
        </p>
      </header>

      {objectivesOf('company').map((objective) => (
        <ObjectiveBlock key={objective.id} objective={objective} />
      ))}

      <footer className="colophon">
        文字取自执行档案正本，逐字不改写。关键结果之后的事项、任务与背景不进这里。
      </footer>
    </main>
  )
}
