import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import type { SystemVersion } from "@/hooks/system/useSystemVersion";

const state = vi.hoisted(() => ({
  data: {
    current_version: "1.2.0",
    latest_version: "v1.3.0",
    is_owner: true,
    update_available: true,
  } as SystemVersion,
}));
vi.mock("@/hooks/system/useSystemVersion", () => ({ useSystemVersion: () => state }));
vi.mock("@/hooks/i18n/useT", () => ({ useT: () => (value: string) => value }));
import { VersionFooter } from "./VersionFooter";

afterEach(() => {
  cleanup();
  state.data.current_version = "1.2.0";
  state.data.app_version = undefined;
  state.data.update_available = true;
});
describe("installed version remains visible beside the update notice", () => {
  it("shows the reported installed version and the newer release separately", () => {
    render(<VersionFooter collapsed={false} />);
    expect(screen.getByText(/1\.2\.0/)).toBeTruthy();
    expect(screen.getByRole("link", { name: /1\.3\.0/ })).toBeTruthy();
  });

  it("still shows the installed version when no update is offered", () => {
    state.data.update_available = false;
    render(<VersionFooter collapsed={false} />);
    expect(screen.getByText(/1\.2\.0/)).toBeTruthy();
  });

  it("shows the image revision when the host has not supplied a version", () => {
    state.data.current_version = "";
    state.data.app_version = "b7715c8";
    render(<VersionFooter collapsed={false} />);
    expect(screen.getByText("Versão b7715c8")).toBeTruthy();
  });

  it("keeps the full image version visible when the sidebar is collapsed", () => {
    state.data.app_version = "v1.2.3";
    render(<VersionFooter collapsed />);
    expect(screen.getByText("1.2.3")).toBeTruthy();
  });
});
