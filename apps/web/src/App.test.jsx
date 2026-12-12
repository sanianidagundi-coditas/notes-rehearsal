import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import App from "./App.jsx";

afterEach(() => vi.restoreAllMocks());

it("lists notes and adds a new one", async () => {
  vi.spyOn(globalThis, "fetch")
    .mockResolvedValueOnce({ ok: true, json: async () => [{ id: 1, title: "First" }] })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ id: 2, title: "Second" }) });
  render(<App />);
  expect(await screen.findByText("First")).toBeInTheDocument();
  await userEvent.type(screen.getByLabelText("Title"), "Second");
  await userEvent.click(screen.getByRole("button", { name: "Add note" }));
  expect(await screen.findByText("Second")).toBeInTheDocument();
});
