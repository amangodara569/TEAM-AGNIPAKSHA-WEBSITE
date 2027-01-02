import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectsShell } from "@/components/projects/ProjectsShell";
import { RocketExplorer } from "@/components/projects/RocketExplorer";
import { lakshyaA3Model } from "@/content/lakshya-a3";

// The parts list works on its own, so visitors without WebGL still get every detail.
describe("RocketExplorer", () => {
  it("shows a part's details when chosen from the list and clears them again", () => {
    Element.prototype.scrollIntoView = () => {};
    render(<RocketExplorer name="Lakshya A3" model={lakshyaA3Model} />);

    const list = screen.getByRole("list", { name: "Parts of Lakshya A3" });
    expect(within(list).getAllByRole("button")).toHaveLength(
      lakshyaA3Model.parts.length
    );

    fireEvent.click(within(list).getByRole("button", { name: /Nozzle/ }));
    expect(screen.getByRole("heading", { name: "Nozzle" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Show all parts" }));
    expect(screen.queryByRole("heading", { name: "Nozzle" })).toBeNull();
  });

  it("renders Lakshya A3 3D explorer and photo slot without Year 1 placeholder", () => {
    render(<ProjectsShell category="rockets" />);
    expect(
      screen.getByRole("group", { name: /3D model of Lakshya A3/ })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "[Image: Lakshya A3 rocket photo]" })
    ).toBeInTheDocument();
    expect(screen.queryByText("[Rocket 1]")).toBeNull();
  });

  it("leaves non-3D project placeholders unchanged on Engines", () => {
    render(<ProjectsShell category="engines" />);
    expect(
      screen.getByRole("img", { name: "[Image: engine 1]" })
    ).toBeInTheDocument();
  });
});
