interface ComparisonCardProps {
  label: string
  messiValue: string | number
  ronaldoValue: string | number
  unit?: string
  higherIsBetter?: "messi" | "ronaldo" | "equal"
}

export default function ComparisonCard({
  label,
  messiValue,
  ronaldoValue,
  unit = "",
  higherIsBetter,
}: ComparisonCardProps) {
  const getBarWidth = (val: number, max: number) =>
    max > 0 ? (val / max) * 100 : 0

  const mMessi =
    typeof messiValue === "string" ? parseFloat(messiValue) : messiValue
  const mRonaldo =
    typeof ronaldoValue === "string" ? parseFloat(ronaldoValue) : ronaldoValue

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md">
      <p className="mb-3 text-center text-sm font-medium text-gray-500">
        {label}
      </p>
      <div className="flex items-center justify-between gap-4">
        <div className="flex w-28 flex-col items-center">
          <span className="text-lg font-bold text-blue-600">{messiValue}</span>
          <span className="text-xs text-gray-400">{unit}</span>
        </div>

        <div className="flex flex-1 flex-col gap-1">
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-gray-100">
            <div
              className="rounded-l-full bg-blue-500 transition-all"
              style={{
                width: `${getBarWidth(mMessi, mMessi + mRonaldo)}%`,
              }}
            />
          </div>
          <p className="text-center text-xs text-gray-400">vs</p>
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-gray-100">
            <div
              className="ml-auto rounded-r-full bg-red-500 transition-all"
              style={{
                width: `${getBarWidth(mRonaldo, mMessi + mRonaldo)}%`,
              }}
            />
          </div>
        </div>

        <div className="flex w-28 flex-col items-center">
          <span className="text-lg font-bold text-red-600">{ronaldoValue}</span>
          <span className="text-xs text-gray-400">{unit}</span>
        </div>
      </div>
      {higherIsBetter && (
        <p className="mt-2 text-center text-xs text-gray-400">
          Advantage:{" "}
          <span
            className={
              higherIsBetter === "messi" ? "font-semibold text-blue-600" : "font-semibold text-red-600"
            }
          >
            {higherIsBetter === "equal" ? "Equal" : higherIsBetter === "messi" ? "Messi" : "Ronaldo"}
          </span>
        </p>
      )}
    </div>
  )
}
