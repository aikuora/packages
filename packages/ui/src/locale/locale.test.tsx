import { Component } from "react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import { mount, unmountAll } from "../testing/mount.tsx";
import { Locale, useLocale } from "./index.ts";

afterEach(unmountAll);

function Spoken() {
  const { language, timeZone } = useLocale();
  return <span>{`${language} ${timeZone ?? "none"}`}</span>;
}

// Draws what threw under it as its message, so a test reads the error a render raised.
class Caught extends Component<{ children: ReactNode }, { message: string | undefined }> {
  override state = { message: undefined as string | undefined };
  static getDerivedStateFromError(error: Error) {
    return { message: error.message };
  }
  override render() {
    return this.state.message === undefined ? (
      this.props.children
    ) : (
      <output>{this.state.message}</output>
    );
  }
}

describe("Locale", () => {
  it("hands its language and time zone to what is under it, the nearest winning", () => {
    const host = mount(
      <Locale language="en" timeZone="UTC">
        <Spoken />
        <Locale language="es-CL" timeZone="America/Santiago">
          <Spoken />
        </Locale>
      </Locale>,
    );
    expect([...host.querySelectorAll("span")].map((span) => span.textContent)).toEqual([
      "en UTC",
      "es-CL America/Santiago",
    ]);
  });

  it("draws nothing of its own", () => {
    const host = mount(
      <Locale language="en">
        <p>Words</p>
      </Locale>,
    );
    expect(host.innerHTML).toBe("<p>Words</p>");
  });

  it("is required: what speaks the person's language throws outside every locale", () => {
    const quiet = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const host = mount(
      <Caught>
        <Spoken />
      </Caught>,
    );
    quiet.mockRestore();
    expect(host.querySelector("output")?.textContent).toMatch(/inside a Locale/);
  });
});
