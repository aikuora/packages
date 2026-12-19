import { BarChart } from "@aikuora/ui";

const DAYS = Array.from({ length: 14 }, (_, index) => `Dec ${index + 5}`);

export function Actions() {
  return (
    <BarChart.Root
      className="w-full max-w-sm"
      values={[12, 18, 9, 0, 22, 31, 27, 19, 24, 0, 28, 35, 30, 17]}
      labels={DAYS}
      unit="actions"
      label="Actions per day, the last 14 days"
    />
  );
}

export function Shared() {
  return (
    <div className="grid w-full max-w-lg grid-cols-2 gap-6">
      <BarChart.Root
        values={[40, 52, 47, 61, 58, 66, 70]}
        labels={DAYS.slice(7)}
        unit="calls"
        label="Calls to Mailer, the last 7 days"
        max={80}
        height={40}
      />
      <BarChart.Root
        values={[8, 12, 5, 9, 14, 11, 6]}
        labels={DAYS.slice(7)}
        unit="calls"
        label="Calls to CRM, the last 7 days"
        max={80}
        height={40}
      />
    </div>
  );
}

export function Past() {
  return (
    <BarChart.Root
      className="w-full max-w-sm"
      values={[4, 6, 3, 8, 5, 7, 9]}
      labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
      unit="approvals"
      label="Approvals last week"
      current={false}
    />
  );
}
