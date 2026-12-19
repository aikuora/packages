import { Meter } from "@aikuora/ui";

function Emails({ used, limit, who }: { used: number; limit: number; who: string }) {
  return (
    <Meter.Root
      className="w-full max-w-sm"
      value={used}
      max={limit}
      aria-valuetext={`${used} of ${limit} emails`}
    >
      <Meter.Head>
        <Meter.Label>{`Emails a day, ${who}`}</Meter.Label>
        <Meter.Value>
          <Meter.Figure>{used}</Meter.Figure> of {limit} emails
        </Meter.Value>
      </Meter.Head>
      <Meter.Track />
    </Meter.Root>
  );
}

export function Calm() {
  return <Emails used={164} limit={300} who="Mailer" />;
}

export function Near() {
  return <Emails used={272} limit={300} who="Mailer" />;
}

export function Limits() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Emails used={40} limit={300} who="Mailer" />
      <Emails used={88} limit={100} who="CRM" />
      <Emails used={100} limit={100} who="Calendar" />
    </div>
  );
}
