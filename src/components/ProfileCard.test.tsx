import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ProfileCard from "./ProfileCard";
import {
  completeProfile,
  emptyProfile,
  partialProfile,
} from "@/lib/fixtures/dashboard";

// SCRUM-162 [S3-M2-TEST] — ProfileCard rendering
describe("ProfileCard", () => {
  // Sprint 6 — Remaining milestone display
  it("displays the number of remaining milestones", () => {
    render(<ProgressCard progress={sampleProgress} />);

    expect(
      screen.getByText("2 milestones remaining")
    ).toBeInTheDocument();
  });

  // Sprint 6 — Singular milestone wording
  it("uses singular wording when one milestone remains", () => {
    render(
      <ProgressCard
        progress={{
          completedMilestones: 2,
          totalMilestones: 3,
          progressPercentage: 67,
        }}
      />
    );

    expect(
      screen.getByText("1 milestone remaining")
    ).toBeInTheDocument();
  });

  // Sprint 6 — Roadmap not started
  it("displays a starting message when no milestones are completed", () => {
    render(
      <ProgressCard
        progress={{
          completedMilestones: 0,
          totalMilestones: 5,
          progressPercentage: 0,
        }}
      />
    );

    expect(
      screen.getByText(
        "Start your journey by completing your first milestone."
      )
    ).toBeInTheDocument();

    expect(
      screen.getByText("5 milestones remaining")
    ).toBeInTheDocument();
  });

  // Sprint 6 — Roadmap in progress
  it("displays encouraging feedback for an incomplete roadmap", () => {
    render(<ProgressCard progress={sampleProgress} />);

    expect(
      screen.getByText(
        "Keep going! You're making progress toward your career goal."
      )
    ).toBeInTheDocument();
  });

  // Sprint 6 — Roadmap completed
  it("displays completion feedback when all milestones are completed", () => {
    render(
      <ProgressCard
        progress={{
          completedMilestones: 5,
          totalMilestones: 5,
          progressPercentage: 100,
        }}
      />
    );

    expect(
      screen.getByText("0 milestones remaining")
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "Congratulations! You have completed your roadmap."
      )
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: "View completed roadmap",
      })
    ).toHaveAttribute("href", "/roadmap");
  });

  // Sprint 6 — Direct roadmap navigation
  it("provides a link to continue an existing roadmap", () => {
    render(<ProgressCard progress={sampleProgress} />);

    expect(
      screen.getByRole("link", {
        name: "Continue roadmap",
      })
    ).toHaveAttribute("href", "/roadmap");
  });

  // Sprint 6 — Preserve the original empty state
  it("does not display roadmap navigation when no roadmap exists", () => {
    render(<ProgressCard progress={null} />);

    expect(
      screen.queryByRole("link", {
        name: "Continue roadmap",
      })
    ).not.toBeInTheDocument();

    expect(
      screen.queryByText(/milestones? remaining/i)
    ).not.toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: "Start onboarding",
      })
    ).toHaveAttribute("href", "/onboarding");
  });
  it("has an accessible Profile section", () => {
    render(<ProfileCard profile={completeProfile} />);
    expect(screen.getByRole("region", { name: "Profile" })).toBeInTheDocument();
  });

  it("renders every field of a complete profile", () => {
    render(<ProfileCard profile={completeProfile} />);
    expect(screen.getByText("Alex Rivera")).toBeInTheDocument();
    expect(screen.getByText("Frontend Engineer")).toBeInTheDocument();
    expect(screen.getByText("Intermediate")).toBeInTheDocument();
  });

  it("shows placeholders for missing fields in a partial profile", () => {
    render(<ProfileCard profile={partialProfile} />);
    expect(screen.getByText("Data Analyst")).toBeInTheDocument();
    expect(screen.getAllByText("Not set yet")).toHaveLength(2);
  });

  it("treats whitespace-only values as missing", () => {
    render(<ProfileCard profile={{ name: "   ", targetRole: "QA Engineer" }} />);
    expect(screen.getAllByText("Not set yet")).toHaveLength(2);
  });

  it("shows an empty state when there is no profile data", () => {
    render(<ProfileCard profile={emptyProfile} />);
    expect(screen.getByText(/no profile details yet/i)).toBeInTheDocument();
    expect(screen.queryByText("Not set yet")).not.toBeInTheDocument();
  });
});
