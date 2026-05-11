export default function ProfitRing({ value = 25 }) {
  const radius = 60;
  const stroke = 10;
  const normalizedRadius = radius - stroke;
  const circumference = normalizedRadius * 2 * Math.PI;

  const offset = circumference - (value / 100) * circumference;

  return (
    <div style={{ position: "relative", width: "140px", height: "140px" }}>
      
      <svg height="140" width="140" style={{ transform: "rotate(-90deg)" }}>
        
        {/* Background */}
        <circle
          stroke="#1f2937"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx="70"
          cy="70"
        />

        {/* Progress */}
        <circle
          stroke="#22c55e"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          r={normalizedRadius}
          cx="70"
          cy="70"
        />
      </svg>

      {/* Text */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        fontSize: "20px",
        fontWeight: "bold"
      }}>
        {value}%
      </div>

    </div>
  );
}