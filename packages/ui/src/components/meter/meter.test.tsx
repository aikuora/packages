import { afterEach, describe, expect, it } from "vite-plus/test";

import { expectAaContrast } from "../../testing/accessibility.ts";
import { contrastRatio, groundOf, toRgba } from "../../testing/colors.ts";
import { mount, unmountAll } from "../../testing/mount.tsx";
import { find, tokenAt } from "../../testing/read.ts";
import { sameColor } from "../../testing/states.ts";
import { THEME_MODES } from "../../testing/themes.ts";
import { Theme } from "../../theme/index.ts";
import { Meter } from "./index.ts";

afterEach(unmountAll);

function Emails({ used }: { used: number }) {
  return (
    <Meter.Root value={used} max={300} aria-valuetext={`${used} of 300 emails`}>
      <Meter.Head>
        <Meter.Label>Emails a day, Acme</Meter.Label>
        <Meter.Value>
          <Meter.Figure>{used}</Meter.Figure> of 300 emails
        </Meter.Value>
      </Meter.Head>
      <Meter.Track />
    </Meter.Root>
  );
}

const trackOf = (host: HTMLElement) => find(host, "[role=meter] > div:nth-of-type(2)");
const indicatorOf = (host: HTMLElement) => find(trackOf(host), "div");

describe("Meter", () => {
  it("is a meter named by its label, its amounts said in words", () => {
    const meter = find(mount(<Emails used={164} />), "[role=meter]");
    expect(meter.getAttribute("aria-valuenow")).toBe("164");
    expect(meter.getAttribute("aria-valuemax")).toBe("300");
    expect(meter.getAttribute("aria-valuetext")).toBe("164 of 300 emails");
    const name = document.getElementById(meter.getAttribute("aria-labelledby")!);
    expect(name?.textContent).toBe("Emails a day, Acme");
  });

  it("fills its track as far as the share used", () => {
    const host = mount(<Emails used={150} />);
    const track = trackOf(host);
    const share =
      indicatorOf(host).getBoundingClientRect().width / track.getBoundingClientRect().width;
    expect(share).toBeCloseTo(0.5, 1);
  });

  it("turns its bar to the waiting ink once it is near its limit", () => {
    const host = mount(
      <Theme name="aikuora" mode="dark">
        <Emails used={100} />
        <Emails used={270} />
      </Theme>,
    );
    const [calm, near] = [...host.querySelectorAll<HTMLElement>("[role=meter]")].map(
      (meter) => getComputedStyle(find(meter, ":scope > div:nth-of-type(2) > div")).backgroundColor,
    );
    expect(near).not.toBe(calm);
    const meter = find(host, "[role=meter]");
    expect(sameColor(near!, tokenAt(meter, "--ui-status-wait-ink"))).toBe(true);
  });

  it.each(THEME_MODES)("draws its bar at 3:1 on its track in $label", ({ name, mode, label }) => {
    for (const used of [100, 270]) {
      const host = mount(
        <Theme name={name} mode={mode}>
          <Emails used={used} />
        </Theme>,
      );
      const bar = indicatorOf(host);
      const ratio = contrastRatio(
        toRgba(getComputedStyle(bar).backgroundColor),
        groundOf(trackOf(host)),
      );
      expect(ratio, `${used} in ${label}`).toBeGreaterThanOrEqual(3);
    }
  });

  it.each(THEME_MODES)("has its words at AA contrast in $label", ({ name, mode, label }) => {
    const host = mount(
      <Theme name={name} mode={mode}>
        <Emails used={164} />
      </Theme>,
    );
    expectAaContrast(host, label);
  });
});
