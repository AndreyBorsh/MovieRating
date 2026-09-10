// Score → color on a 0–10 scale (darker stops read on the light off-white theme).
// Green = good, gold = middling, orange/red = weak. More gradations so a 7.3
// clearly looks "good", not "bad".
export function scoreColor(score) {
  const n = typeof score === "number" ? score : parseFloat(score);
  if (n >= 8.0) return "text-emerald-600"; // отлично
  if (n >= 7.0) return "text-green-600";   // хорошо
  if (n >= 6.0) return "text-lime-600";    // выше среднего
  if (n >= 5.0) return "text-amber-500";   // средне
  if (n >= 4.0) return "text-orange-500";  // ниже среднего
  return "text-rose-500";                  // плохо (красный)
}

const SIZES = { sm: "text-base", md: "text-lg", lg: "text-4xl" };

export default function ScoreBadge({ score, size = "md" }) {
  const n = typeof score === "number" ? score : parseFloat(score);
  return (
    <span className={`font-bold tracking-tight ${scoreColor(n)} ${SIZES[size] || SIZES.md}`}>
      {n > 0 ? n.toFixed(2) : "—"}
    </span>
  );
}
