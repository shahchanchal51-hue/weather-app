function WeatherDetail({ value, label }) {
  return (
    <div className="flex-1 bg-sky-50 rounded-lg p-3">
      <div className="font-bold text-slate-700">{value}</div>
      <div className="text-xs text-slate-500">{label}</div>
    </div>
  );
}

export default WeatherDetail;