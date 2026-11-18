import type { Meta, StoryObj } from "@storybook/react-vite";
import { AddIcon, CloseIcon, SearchIcon } from "../icons";
import { iconArg } from "../storybook/iconControl";
import { IconButton } from "./IconButton";

const icon = iconArg(
  "icon",
  { Close: <CloseIcon />, Add: <AddIcon />, Search: <SearchIcon /> },
  { allowNone: false },
);

const meta = {
  title: "Parts/IconButton",
  component: IconButton,
  argTypes: {
    ...icon.argTypes,
    type: { control: "inline-radio", options: ["button", "submit", "reset"] },
  },
  decorators: [icon.decorator],
  args: { "aria-label": "Close", icon: "Close" },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Add: Story = { args: { "aria-label": "Add item", icon: "Add" } };
