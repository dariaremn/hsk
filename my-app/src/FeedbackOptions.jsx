function FeedbackOptions({ options, onLeaveFeedback }) {
  if (!options) return null;

  return (
    <div>
      {options.map((option) => (
        <button key={option} onClick={() => onLeaveFeedback(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}

export default FeedbackOptions;
