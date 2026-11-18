import { recipe } from "@vanilla-extract/recipes";
import { focusRing, forcedColors } from "../theme/focus.css";
import { vars } from "../theme/tokens.css";

export const button = recipe({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: vars.space[8],
    boxSizing: "border-box",
    border: "1px solid transparent",
    borderRadius: vars.radius[8],
    fontFamily: vars.font.sans,
    fontSize: vars.fontSize[16],
    fontWeight: vars.fontWeight.bold,
    lineHeight: 1,
    whiteSpace: "nowrap",
    textDecoration: "none",
    cursor: "pointer",
    transition: `background-color ${vars.motion.fast}, color ${vars.motion.fast}, border-color ${vars.motion.fast}`,
    ...focusRing, // cannot be switched off by a variant
    selectors: {
      '&[aria-disabled="true"]': { cursor: "default" },
    },
    "@media": {
      [forcedColors]: {
        selectors: {
          '&[aria-disabled="true"]': {
            color: "GrayText",
            borderColor: "GrayText",
          },
        },
      },
    },
  },
  variants: {
    variant: {
      solid: {
        background: vars.color.key,
        color: vars.color.textOnFill,
        selectors: {
          '&:hover:not([aria-disabled="true"])': {
            background: vars.color.keyHover,
            textDecoration: "underline",
          },
          '&:active:not([aria-disabled="true"])': {
            background: vars.color.keyActive,
          },
          '&[aria-disabled="true"]': {
            background: vars.color.disabledFill,
            color: vars.color.disabledText,
          },
        },
      },
      outline: {
        background: vars.color.surface,
        color: vars.color.keyText,
        borderColor: "currentColor",
        selectors: {
          '&:hover:not([aria-disabled="true"])': {
            background: vars.color.keySubtle,
            textDecoration: "underline",
          },
          '&[aria-disabled="true"]': { color: vars.color.disabledFill },
        },
      },
      text: {
        background: "transparent",
        color: vars.color.keyText,
        selectors: {
          '&:hover:not([aria-disabled="true"])': {
            background: vars.color.keySubtle,
            textDecoration: "underline",
          },
          '&[aria-disabled="true"]': { color: vars.color.disabledFill },
        },
      },
    },
    size: {
      lg: { minHeight: 56, minWidth: 136, padding: `0 ${vars.space[16]}` },
      md: { minHeight: 48, minWidth: 96, padding: `0 ${vars.space[16]}` },
      sm: {
        minHeight: 36,
        minWidth: 80,
        padding: `0 ${vars.space[12]}`,
        borderRadius: "6px",
      },
    },
  },
  defaultVariants: { variant: "solid", size: "md" },
});
