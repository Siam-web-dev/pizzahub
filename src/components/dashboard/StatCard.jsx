export default function StatCard({ label, value, icon: Icon, accent = "red" }) {
  const accentStyles = {
    red: "bg-red-50 text-[#d93829] dark:bg-red-950/40",
    amber: "bg-amber-50 text-amber-600 dark:bg-amber-950/40",
    green: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40",
    stone: "bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300",
  };

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-800 dark:bg-[#1d1815]">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
          {label}
        </p>
        {Icon && (
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl ${
              accentStyles[accent] || accentStyles.red
            }`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      <p className="mt-3 text-3xl font-extrabold text-stone-900 dark:text-white">
        {value}
      </p>
    </div>
  );
}
