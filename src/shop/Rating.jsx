export default function Rating({ rating = 0 }) {
  return (
    <div className="flex items-center my-1">
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={rating > i ? "text-yellow-400" : "text-gray-300"}
          >
            ★
          </span>
        ))}
      </div>
      <span className="text-xs text-gray-500 ml-1">{rating}/5</span>
    </div>
  );
}
