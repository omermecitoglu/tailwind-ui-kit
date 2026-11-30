import "./preview.css";
import type { Preview } from "@storybook/react-vite";

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Color theme",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "dark",
  },
  decorators: [
    (Story, context) => {
      document.body.dataset.theme = context.globals.theme;
      return (
        <div className="min-h-screen p-4 bg-white dark:bg-slate-900">
          <Story />
        </div>
      );
    },
  ],
  parameters: {
    layout: "fullscreen",
  },
};

export default preview;
