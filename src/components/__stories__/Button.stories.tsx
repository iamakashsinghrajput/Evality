import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Button from "../Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost"],
      description: "Visual style of the button",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size of the button",
    },
    withArrow: {
      control: "boolean",
      description: "Show an arrow icon after the label",
    },
    children: {
      control: "text",
      description: "Button label",
    },
  },
  args: {
    children: "Book a Demo",
    variant: "primary",
    size: "md",
    withArrow: false,
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    variant: "primary",
    children: "Book a Demo",
  },
};

export const PrimaryWithArrow: Story = {
  args: {
    variant: "primary",
    children: "Book a Demo",
    withArrow: true,
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Learn More",
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    children: "Join Waitlist",
  },
};

export const Ghost: Story = {
  args: {
    variant: "ghost",
    children: "Login",
  },
};

export const Small: Story = {
  args: {
    variant: "primary",
    size: "sm",
    children: "Small",
  },
};

export const Medium: Story = {
  args: {
    variant: "primary",
    size: "md",
    children: "Medium",
  },
};

export const Large: Story = {
  args: {
    variant: "primary",
    size: "lg",
    children: "Large",
  },
};

export const AsLink: Story = {
  args: {
    variant: "primary",
    children: "Go to Demo",
    withArrow: true,
    href: "#demo",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
          Variants
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
      </div>
      <div>
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
          With Arrow
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" withArrow>Book a Demo</Button>
          <Button variant="secondary" withArrow>Learn More</Button>
          <Button variant="outline" withArrow>Join Waitlist</Button>
        </div>
      </div>
      <div>
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
          Sizes
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary" size="md">Medium</Button>
          <Button variant="primary" size="lg">Large</Button>
        </div>
      </div>
    </div>
  ),
};
