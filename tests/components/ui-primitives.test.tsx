import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Badge } from "@/components/ui/Badge";
import { BrandText } from "@/components/ui/BrandText";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Input } from "@/components/ui/Input";
import { NavLink } from "@/components/ui/NavLink";
import { Textarea } from "@/components/ui/Textarea";

// Button variants, link mode, disabled state, and accessible names.
describe("Button", () => {
  it("renders all button variants and handles click events", () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <Button variant="primary" onClick={onClick}>
        Launch
      </Button>
    );
    const btn = screen.getByRole("button", { name: "Launch" });
    btn.click();
    expect(onClick).toHaveBeenCalledTimes(1);

    for (const variant of ["secondary", "ghost", "link", "icon"] as const) {
      rerender(
        <Button variant={variant} ariaLabel={`${variant} action`}>
          {variant}
        </Button>
      );
      expect(screen.getByRole("button", { name: `${variant} action` })).toBeInTheDocument();
    }
  });

  it("renders an anchor link when href is provided and supports disabled buttons", () => {
    const { rerender } = render(<Button href="/projects">Projects</Button>);
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/projects");

    rerender(<Button disabled>Disabled</Button>);
    expect(screen.getByRole("button", { name: "Disabled" })).toBeDisabled();
  });
});

// NavLink active styling and href rendering.
describe("NavLink", () => {
  it("applies active accent class when active is true", () => {
    const { rerender } = render(<NavLink href="/blog">Blog</NavLink>);
    const link = screen.getByRole("link", { name: "Blog" });
    expect(link).toHaveAttribute("href", "/blog");
    expect(link).toHaveClass("text-muted");

    rerender(
      <NavLink href="/blog" active>
        Blog
      </NavLink>
    );
    expect(screen.getByRole("link", { name: "Blog" })).toHaveClass("text-accent");
  });
});

// Card, Badge, and ImagePlaceholder semantics and accessibility attributes.
describe("Card, Badge, and ImagePlaceholder", () => {
  it("renders Card and Badge content", () => {
    render(
      <Card>
        <Badge>Flown</Badge>
        <p>Rocket card</p>
      </Card>
    );
    expect(screen.getByText("Flown")).toBeInTheDocument();
    expect(screen.getByText("Rocket card")).toBeInTheDocument();
  });

  it("renders ImagePlaceholder with img role when no src is given and alt when src exists", () => {
    const { rerender } = render(<ImagePlaceholder label="[Image: Rocket]" />);
    expect(screen.getByRole("img", { name: "[Image: Rocket]" })).toBeInTheDocument();

    rerender(
      <ImagePlaceholder
        label="Rocket"
        src="/imgs/rocket.jpg"
        alt="Rocket on pad"
      />
    );
    expect(screen.getByAltText("Rocket on pad")).toHaveAttribute("src", "/imgs/rocket.jpg");
  });
});

// Input and Textarea associate error text using aria-describedby.
describe("Input and Textarea", () => {
  it("links error messages with aria-describedby and role=alert", () => {
    render(
      <>
        <Input
          id="email"
          name="email"
          label="Email"
          value=""
          onChange={vi.fn()}
          error="Please enter a valid email address."
        />
        <Textarea
          id="message"
          name="message"
          label="Message"
          value=""
          onChange={vi.fn()}
          error="Please enter a message."
        />
      </>
    );

    const emailInput = screen.getByLabelText("Email");
    expect(emailInput).toHaveAttribute("aria-invalid", "true");
    expect(emailInput).toHaveAttribute("aria-describedby", "email-error");
    expect(screen.getByText("Please enter a valid email address.")).toHaveAttribute("id", "email-error");

    const messageInput = screen.getByLabelText("Message");
    expect(messageInput).toHaveAttribute("aria-invalid", "true");
    expect(messageInput).toHaveAttribute("aria-describedby", "message-error");
  });
});

// BrandText highlights written Agnipaksha/AGNIPAKSHA words in blue while leaving emails plain.
describe("BrandText", () => {
  it("applies text-hero-brand to Agnipaksha and skips lowercase email strings", () => {
    render(
      <p>
        <BrandText text="Team Agnipaksha and AGNIPAKSHA email agnipaksha.vitbhopal@gmail.com" />
      </p>
    );
    expect(screen.getByText("Agnipaksha")).toHaveClass("text-hero-brand");
    expect(screen.getByText("AGNIPAKSHA")).toHaveClass("text-hero-brand");
    expect(screen.getByText(/agnipaksha\.vitbhopal@gmail\.com/)).not.toHaveClass(
      "text-hero-brand"
    );
  });

  it("applies designated hardware colors to rocket, motor, and engine names", () => {
    render(
      <p>
        <BrandText text="Rocket Lakshya A3 powered by L509 and Project HyPE" />
      </p>
    );
    expect(screen.getByText("Lakshya A3")).toHaveClass("text-vehicle-rocket");
    expect(screen.getByText("L509")).toHaveClass("text-vehicle-motor");
    expect(screen.getByText("Project HyPE")).toHaveClass("text-vehicle-engine");
  });
});
