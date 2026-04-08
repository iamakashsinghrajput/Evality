import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Header from "../Header";

const meta: Meta<typeof Header> = {
  title: "Components/Header",
  component: Header,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof Header>;

export const Default: Story = {};

export const WithScrollableContent: Story = {
  render: () => (
    <div>
      <Header />
      <div className="p-10 space-y-6">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="h-24 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 text-sm">
            Scroll to see header shadow
          </div>
        ))}
      </div>
    </div>
  ),
};
