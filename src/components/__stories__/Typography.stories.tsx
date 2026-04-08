import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta: Meta = {
  title: "Brand/Typography",
};

export default meta;
type Story = StoryObj;

export const FontFamily: Story = {
  render: () => (
    <div className="flex flex-col gap-10 max-w-xl">
      <div>
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
          Display — DM Sans
        </p>
        <p className="font-display text-4xl font-bold text-gray-900 mb-1">
          Evality.Ai
        </p>
        <p className="font-display text-2xl font-semibold text-gray-900 mb-1">
          AI-Powered Recruitment
        </p>
        <p className="font-display text-lg font-medium text-gray-600">
          Close positions faster with intelligent screening
        </p>
      </div>

      <div>
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
          Body — Plus Jakarta Sans
        </p>
        <p className="font-body text-base text-gray-700 leading-relaxed">
          Evality uses AI to automate candidate screening, ranking, and recruiter
          workflows so hiring teams can close positions faster. Built for
          recruitment and staffing agencies who need speed without sacrificing
          quality.
        </p>
      </div>
    </div>
  ),
};

export const TypeScale: Story = {
  render: () => (
    <div className="flex flex-col gap-5 max-w-2xl">
      <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">
        Type Scale
      </p>
      {[
        { label: "Display XL", className: "font-display text-5xl font-bold" },
        { label: "Display LG", className: "font-display text-4xl font-bold" },
        { label: "Heading 1", className: "font-display text-3xl font-semibold" },
        { label: "Heading 2", className: "font-display text-2xl font-semibold" },
        { label: "Heading 3", className: "font-display text-xl font-semibold" },
        { label: "Body LG", className: "font-body text-lg font-normal" },
        { label: "Body", className: "font-body text-base font-normal" },
        { label: "Body SM", className: "font-body text-sm font-normal" },
        { label: "Caption", className: "font-body text-xs font-medium uppercase tracking-wider" },
      ].map(({ label, className }) => (
        <div key={label} className="flex items-baseline gap-6">
          <span className="text-[11px] font-mono text-gray-400 w-24 shrink-0 text-right">
            {label}
          </span>
          <span className={`${className} text-gray-900`}>
            Hire smarter, faster
          </span>
        </div>
      ))}
    </div>
  ),
};

export const FontWeights: Story = {
  render: () => (
    <div className="flex flex-col gap-4 max-w-lg">
      <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">
        Font Weights — DM Sans
      </p>
      {[
        { weight: "Regular", className: "font-normal", value: "400" },
        { weight: "Medium", className: "font-medium", value: "500" },
        { weight: "Semibold", className: "font-semibold", value: "600" },
        { weight: "Bold", className: "font-bold", value: "700" },
      ].map(({ weight, className, value }) => (
        <div key={weight} className="flex items-baseline gap-6">
          <span className="text-[11px] font-mono text-gray-400 w-20 shrink-0 text-right">
            {value}
          </span>
          <span className={`font-display text-2xl ${className} text-gray-900`}>
            {weight} — Evality.Ai
          </span>
        </div>
      ))}
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-6 max-w-lg">
      <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">
        Brand Colors
      </p>
      <div className="grid grid-cols-2 gap-3">
        {[
          { name: "Brand Primary", hex: "#6357d9", className: "bg-[#6357d9]", textLight: true },
          { name: "Brand Dark", hex: "#5346cc", className: "bg-[#5346cc]", textLight: true },
          { name: "Brand Light", hex: "#6357d9/8%", className: "bg-[#6357d9]/[0.08]", textLight: false },
          { name: "Brand Subtle", hex: "#6357d9/4%", className: "bg-[#6357d9]/[0.04]", textLight: false },
          { name: "Gray 900", hex: "#111827", className: "bg-gray-900", textLight: true },
          { name: "Gray 700", hex: "#374151", className: "bg-gray-700", textLight: true },
          { name: "Gray 600", hex: "#4B5563", className: "bg-gray-600", textLight: true },
          { name: "Gray 100", hex: "#F3F4F6", className: "bg-gray-100", textLight: false },
        ].map(({ name, hex, className, textLight }) => (
          <div
            key={name}
            className={`${className} rounded-xl p-4 flex flex-col justify-end h-24`}
          >
            <span className={`text-xs font-semibold ${textLight ? "text-white" : "text-gray-700"}`}>
              {name}
            </span>
            <span className={`text-[10px] font-mono ${textLight ? "text-white/60" : "text-gray-500"}`}>
              {hex}
            </span>
          </div>
        ))}
      </div>
    </div>
  ),
};
