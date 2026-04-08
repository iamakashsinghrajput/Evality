import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Logo from "../Logo";

const meta: Meta<typeof Logo> = {
  title: "Brand/Logo",
  component: Logo,
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Logo size",
    },
  },
  args: {
    size: "md",
  },
};

export default meta;
type Story = StoryObj<typeof Logo>;

export const Default: Story = {};

export const Small: Story = { args: { size: "sm" } };

export const Medium: Story = { args: { size: "md" } };

export const Large: Story = { args: { size: "lg" } };

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-6 items-start">
      <div>
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Small</p>
        <Logo size="sm" />
      </div>
      <div>
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Medium</p>
        <Logo size="md" />
      </div>
      <div>
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Large</p>
        <Logo size="lg" />
      </div>
    </div>
  ),
};

export const OnDarkBackground: Story = {
  render: () => (
    <div className="bg-gray-900 p-8 rounded-xl">
      <span className="[&_span]:!text-white">
        <Logo size="md" />
      </span>
    </div>
  ),
};
