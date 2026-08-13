function ScoreCard({ score }) {
  return (
    <div className="score-card">
      <h2>Resume Score</h2>

      <div className="score">
        {score}/100
      </div>

      <p>
        Your resume performance score
      </p>
    </div>
  );
}

export default ScoreCard;