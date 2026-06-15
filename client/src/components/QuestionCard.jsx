const QuestionCard = ({ index, question, answer, onChange }) => (
  <div className="card-surface p-6">
    <p className="text-sm font-semibold uppercase tracking-wide text-brand-100">Question {index + 1}</p>
    <h3 className="mt-2 text-lg font-semibold text-white">{question}</h3>
    <textarea
      className="input-field mt-4 min-h-36 resize-y"
      placeholder="Write your answer here..."
      value={answer}
      onChange={(event) => onChange(index, event.target.value)}
    />
  </div>
);

export default QuestionCard;

