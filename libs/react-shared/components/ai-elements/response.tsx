"use client";

import { cn } from '@libs/ui/utils/cn';
import { type ComponentProps, memo } from "react";
import { Streamdown } from "streamdown";
import { code } from "@streamdown/code";

type ResponseProps = ComponentProps<typeof Streamdown>;

/** Plugins config — only code highlighting, no mermaid/math to keep bundle small */
const plugins = { code };

export const Response = memo(
  ({ className, ...props }: ResponseProps) => (
    <Streamdown
      plugins={plugins}
      className={cn(
        "size-full [&>*:first-child]:mt-0 [&>*:last-child]:mb-0",
        className
      )}
      {...props}
    />
  ),
  (prevProps, nextProps) => prevProps.children === nextProps.children
);

Response.displayName = "Response";
