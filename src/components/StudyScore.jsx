import { getStudyScore } from '../utils/studyScore.js'

function StudyScore({ cafe, compact = false }) {
  const { score, knownCount, totalFactors, factors } = getStudyScore(cafe)
  const scoreText = score === null ? 'Not enough sample data' : `${score} / 100`

  if (compact) {
    return (
      <div
        aria-label={`Sample Study Score: ${scoreText}; ${knownCount} of ${totalFactors} factors known`}
        className="study-score-compact"
      >
        <span>Study score · sample</span>
        <strong>{scoreText}</strong>
        <small>{knownCount}/{totalFactors} factors known</small>
      </div>
    )
  }

  return (
    <section aria-label="Transparent sample Study Score" className="study-score">
      <div className="study-score-heading">
        <div>
          <span className="eyebrow">A TRANSPARENT SAMPLE METRIC</span>
          <h3>Study Score</h3>
        </div>
        <strong>{scoreText}</strong>
      </div>
      <p className="study-score-coverage">
        {knownCount} of {totalFactors} factors known. Unknown values are excluded,
        not scored as zero.
      </p>
      <ul className="study-score-factors">
        {factors.map((factor) => (
          <li
            className={
              factor.value === null
                ? 'is-unknown'
                : factor.value
                  ? 'is-positive'
                  : 'is-negative'
            }
            key={factor.label}
          >
            <span>{factor.label}</span>
            <strong>{factor.description}</strong>
          </li>
        ))}
      </ul>
      <p className="study-score-method">
        Noise uses the Quiet seating sample field. Each known factor has equal
        weight: available earns 1 point and unavailable earns 0. Affordability
        passes when the upper end of the sample price range is at or below NPR
        800. This fictional sample score is not venue-verified.
      </p>
    </section>
  )
}

export default StudyScore
