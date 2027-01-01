import React from "react";

import { useLocale } from "@calcom/lib/hooks/useLocale";
import classNames from "@calcom/ui/classNames";

type SkeletonBaseProps = {
  className?: string;
};

interface SkeletonContainer {
  as?: "div" | "ul" | "li" | "section";
  children?: React.ReactNode;
  className?: string;
}

type SkeletonLoaderProps = {
  className: string;
};

const SkeletonAvatar: React.FC<SkeletonBaseProps> = ({ className }) => {
  return <div className={classNames(`bg-emphasis me-3 mt-1 rounded-full`, className)} />;
};

/** The elements that text is in. With all HTML and SVG elements, every use is compared with the props of each of them. */
type TextElement = "div" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "label" | "p" | "span";

type SkeletonOwnProps = {
  className?: string;
  children: React.ReactNode;
  loading?: boolean;
  /**
   * Assumes that the text needs translation by default and wait for it.
   */
  waitForTranslation?: boolean;
  /**
   * Classes that you need only in loading state
   */
  loadingClassName?: string;
};

type SkeletonProps<T> = { as: T } & SkeletonOwnProps &
  (T extends React.FC<infer P> ? P : T extends TextElement ? JSX.IntrinsicElements[T] : never);

const SkeletonBase = ({
  as: Component,
  className = "",
  children,
  loading = false,
  waitForTranslation = true,
  loadingClassName = "",
  ...rest
}: SkeletonOwnProps & { as: React.ComponentType<React.PropsWithChildren<SkeletonBaseProps>> }) => {
  const { isLocaleReady } = useLocale();
  loading = (waitForTranslation ? !isLocaleReady : false) || loading;
  return (
    <Component
      className={classNames(
        loading
          ? classNames("font-size-0 bg-emphasis animate-pulse rounded-md text-transparent", loadingClassName)
          : "",
        className
      )}
      {...rest}>
      {children}
    </Component>
  );
};

/** Its props are those of the element or component in `as`. */
const Skeleton = SkeletonBase as <T extends TextElement | React.FC>(props: SkeletonProps<T>) => JSX.Element;

const SkeletonText: React.FC<SkeletonBaseProps & { invisible?: boolean; style?: React.CSSProperties }> = ({
  className = "",
  invisible = false,
  style,
}) => {
  return (
    <span
      style={style}
      className={classNames(
        `font-size-0 bg-emphasis inline-block animate-pulse rounded-md empty:before:inline-block empty:before:content-['']`,
        className,
        invisible ? "invisible" : ""
      )}
    />
  );
};

const SkeletonButton: React.FC<SkeletonBaseProps> = ({ className }) => {
  return (
    <SkeletonContainer>
      <div className={classNames(`bg-emphasis rounded-md`, className)} />
    </SkeletonContainer>
  );
};

const SkeletonContainer: React.FC<SkeletonContainer> = ({ children, as, className }) => {
  const Component = as || "div";
  return <Component className={classNames("animate-pulse", className)}>{children}</Component>;
};

const SelectSkeletonLoader: React.FC<SkeletonLoaderProps> = ({ className }) => {
  return (
    <li
      className={classNames(
        "border-subtle group flex w-full items-center justify-between rounded-sm border px-[10px] py-3",
        className
      )}>
      <div className="grow truncate text-sm">
        <div className="flex justify-between">
          <SkeletonText className="h-4 w-32" />
          <SkeletonText className="h-4 w-4" />
        </div>
      </div>
    </li>
  );
};

export { Skeleton, SkeletonAvatar, SkeletonText, SkeletonButton, SkeletonContainer, SelectSkeletonLoader };
