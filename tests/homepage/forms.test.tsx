import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EarlyAccessForm } from "@/components/homepage/EarlyAccessForm";
import { EarlyAccessSection } from "@/components/homepage/EarlyAccessSection";
import { FooterSignup } from "@/components/homepage/SiteFooter";

describe("EarlyAccessSection", () => {
  it("preserves the heading copy in two controlled desktop lines", () => {
    render(<EarlyAccessSection />);
    const heading = screen.getByRole("heading", {
      name: "Build a culture people can see.",
    });

    expect(heading).toHaveTextContent("Build a culture people can see.");
    expect(heading.querySelectorAll("span")).toHaveLength(2);
    expect(heading.querySelectorAll("span")[1]).toHaveTextContent("can see.");
    const description = screen.getByText(
      /Share a few details about your company\./,
    );
    expect(description.className).toContain("earlyDescription");
  });
});

describe("EarlyAccessForm", () => {
  it("shows only the two requested fields without a step label", () => {
    render(<EarlyAccessForm />);

    expect(screen.getByLabelText("Full name")).toBeInTheDocument();
    expect(screen.getByLabelText("Work email")).toBeInTheDocument();
    expect(screen.queryByLabelText("Company name")).not.toBeInTheDocument();
    expect(screen.queryByText("Step 1 of 2")).not.toBeInTheDocument();
  });

  it("groups consent with the submit button and compacts the email helper", () => {
    render(<EarlyAccessForm />);

    const consent = screen.getByText(/^By joining/);
    const button = screen.getByRole("button", { name: "Continue" });
    const emailField = screen.getByLabelText("Work email").parentElement;

    expect(consent.parentElement).toBe(button.parentElement);
    expect(consent.parentElement?.className).toContain("formFooter");
    expect(emailField?.className).toContain("fieldCompactHint");
  });

  it("shows required errors and focuses the first invalid field", async () => {
    const user = userEvent.setup();
    render(<EarlyAccessForm />);

    await user.click(screen.getByRole("button", { name: "Continue" }));

    expect(screen.getByText("Enter your full name.")).toBeInTheDocument();
    expect(screen.getByText("Enter your work email.")).toBeInTheDocument();
    expect(screen.getByLabelText("Full name")).toHaveFocus();
  });

  it("rejects an invalid email", async () => {
    const user = userEvent.setup();
    render(<EarlyAccessForm />);

    await user.type(screen.getByLabelText("Full name"), "Maya Daniel");
    await user.type(screen.getByLabelText("Work email"), "invalid");
    await user.click(screen.getByRole("button", { name: "Continue" }));

    expect(screen.getByText("Enter a valid work email.")).toBeInTheDocument();
  });

  it("shows confirmation after valid submission", async () => {
    const user = userEvent.setup();
    render(<EarlyAccessForm />);

    await user.type(screen.getByLabelText("Full name"), "Maya Daniel");
    await user.type(screen.getByLabelText("Work email"), "maya@example.com");
    await user.click(screen.getByRole("button", { name: "Continue" }));

    expect(screen.getByRole("status")).toHaveTextContent("You're on the early access list");
  });
});

describe("FooterSignup", () => {
  it("validates and confirms a waitlist email locally", async () => {
    const user = userEvent.setup();
    render(<FooterSignup />);

    await user.click(screen.getByRole("button", { name: "Join the Waitlist" }));
    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Email address"), "maya@example.com");
    await user.click(screen.getByRole("button", { name: "Join the Waitlist" }));
    expect(screen.getByRole("status")).toHaveTextContent("Thanks — you're on the list.");
  });
});
