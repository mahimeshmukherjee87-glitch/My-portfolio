import type { MouseEventHandler, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "quiet";

interface ButtonCommonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
}

type LinkButtonProps = ButtonCommonProps & {
  href: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
  rel?: string;
  download?: boolean | string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

type NativeButtonProps = ButtonCommonProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

export type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const { children, variant = "primary", className = "", ...elementProps } = props;
  const classes = `button button--${variant} ${className}`.trim();

  if (props.href !== undefined) {
    const { href, target, rel, download, onClick } = props;

    return (
      <a
        aria-describedby={elementProps["aria-describedby"]}
        aria-label={elementProps["aria-label"]}
        className={classes}
        download={download}
        href={href}
        onClick={onClick}
        rel={target === "_blank" ? (rel ?? "noreferrer") : rel}
        target={target}
      >
        {children}
      </a>
    );
  }

  const { type = "button", disabled, onClick } = props;

  return (
    <button
      aria-describedby={elementProps["aria-describedby"]}
      aria-label={elementProps["aria-label"]}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
}
