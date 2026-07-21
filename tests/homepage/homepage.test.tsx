import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Homepage } from "@/components/homepage/Homepage";

describe("EzRewards homepage", () => {
  it("renders the Figma sections and exact hero copy", () => {
    render(<Homepage />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "GREAT WORK SHOULD NEVER GO UNSEEN.",
    );
    expect(
      document.getElementById("fragmented-motion-heading"),
    ).toHaveTextContent(
      "A thank-you in one tool.A reward in another.The bigger picture nowhere.",
    );
    expect(screen.getByText("The Appreciation Loop")).toBeInTheDocument();
    expect(screen.getByText("Recognition")).toBeInTheDocument();
    expect(screen.getByText("Rewards + Wallet")).toBeInTheDocument();
    expect(screen.getByText("Reports + AI")).toBeInTheDocument();
    expect(screen.getByText("Built For The Whole Company")).toBeInTheDocument();
    expect(screen.getByText("Early Access")).toBeInTheDocument();
  });

  it("renders five appreciation cards and four audience cards", () => {
    render(<Homepage />);

    expect(screen.getAllByTestId("loop-card")).toHaveLength(5);
    expect(screen.getAllByTestId("audience-card")).toHaveLength(4);
  });

  it("renders the four Figma audience icons instead of angled arrows", () => {
    render(<Homepage />);

    const expectedIcons = [
      "audience-hr-people.svg",
      "audience-founders.svg",
      "audience-operations.svg",
      "audience-admins.svg",
    ];
    const cards = screen.getAllByTestId("audience-card");

    expect(cards).toHaveLength(expectedIcons.length);
    cards.forEach((card, index) => {
      const icon = within(card).getByTestId("audience-icon");
      const image = icon.querySelector("img");

      expect(image).not.toBeNull();
      expect(image).toHaveAttribute(
        "src",
        expect.stringContaining(expectedIcons[index]),
      );
      expect(image).toHaveAttribute("alt", "");
      expect(card).not.toHaveTextContent("↗");
    });
  });

  it("connects the main navigation to page sections", () => {
    render(<Homepage />);

    const navigation = within(screen.getByRole("navigation", { name: "Main navigation" }));
    expect(navigation.getByRole("link", { name: "Product" })).toHaveAttribute("href", "#product");
    expect(navigation.getByRole("link", { name: "How It Works" })).toHaveAttribute("href", "#how-it-works");
    expect(navigation.getByRole("link", { name: "Pricing" })).toHaveAttribute("href", "#pricing");
    expect(navigation.getByRole("link", { name: "About" })).toHaveAttribute("href", "#about");
  });

  it("renders the updated hero actions and two-line early-access heading", () => {
    render(<Homepage />);

    expect(screen.getByRole("link", { name: "See how it works" })).toHaveAttribute("data-variant", "outline");
    expect(screen.getByRole("heading", { name: "Build a culture people can see." }).querySelectorAll("span")).toHaveLength(2);
    expect(screen.getByPlaceholderText("Enter your work email address")).toBeInTheDocument();
  });

  it("exposes the mobile menu state accessibly", async () => {
    const user = userEvent.setup();
    render(<Homepage />);

    const menu = screen.getByRole("button", { name: "Menu" });
    expect(menu).toHaveAttribute("aria-expanded", "false");
    await user.click(menu);
    expect(menu).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: "Mobile navigation" })).toBeInTheDocument();
  });
});
