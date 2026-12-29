"use client";

import type { ComponentProps } from "react";

import * as LightboxPrimitive from "@ramka/react/lightbox";
import { ChevronLeftIcon, ChevronRightIcon, XIcon, ZoomInIcon, ZoomOutIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ButtonStyleProps = Pick<ComponentProps<typeof Button>, "variant" | "size">;

type LightboxHandle = LightboxPrimitive.LightboxHandle;

const createLightboxHandle = LightboxPrimitive.createHandle;

function Lightbox(props: ComponentProps<typeof LightboxPrimitive.Root>) {
  return <LightboxPrimitive.Root {...props} />;
}

function LightboxTrigger({
  className,
  ...props
}: ComponentProps<typeof LightboxPrimitive.Trigger>) {
  return (
    <LightboxPrimitive.Trigger
      data-slot="lightbox-trigger"
      className={cn(
        "focus-visible:ring-ring/50 cursor-zoom-in outline-none focus-visible:ring-3",
        className,
      )}
      {...props}
    />
  );
}

function LightboxPortal(props: ComponentProps<typeof LightboxPrimitive.Portal>) {
  return <LightboxPrimitive.Portal data-slot="lightbox-portal" {...props} />;
}

function LightboxBackdrop({
  className,
  ...props
}: ComponentProps<typeof LightboxPrimitive.Backdrop>) {
  return (
    <LightboxPrimitive.Backdrop
      data-slot="lightbox-backdrop"
      className={cn(
        "fixed inset-0 z-50 bg-background opacity-0",
        "transition-opacity duration-(--lightbox-pull-snap-duration,var(--lightbox-vt-duration,360ms)) ease-(--lightbox-pull-snap-easing,cubic-bezier(0.16,1,0.3,1))",
        "data-open:opacity-[calc(1-var(--lightbox-pull-progress,0)*0.6)] data-open:starting:opacity-0",
        "data-pulling:transition-none",
        className,
      )}
      {...props}
    />
  );
}

function LightboxContent({
  className,
  ...props
}: ComponentProps<typeof LightboxPrimitive.Content>) {
  return (
    <LightboxPortal>
      <LightboxBackdrop />
      <LightboxPrimitive.Content
        data-slot="lightbox-content"
        className={cn(
          "group/lightbox fixed inset-0 z-50 flex flex-col overscroll-contain opacity-0 outline-none",
          "transition-opacity duration-(--lightbox-vt-duration,360ms) ease-[cubic-bezier(0.16,1,0.3,1)]",
          "data-open:opacity-100 data-open:starting:opacity-0",
          "[--lb-inset-bottom:calc(4rem+env(safe-area-inset-bottom,0px))] [--lb-inset-top:calc(4rem+env(safe-area-inset-top,0px))] [--lb-inset-x:0px]",
          "md:[--lb-inset-bottom:calc(4.5rem+env(safe-area-inset-bottom,0px))] md:[--lb-inset-top:calc(4.5rem+env(safe-area-inset-top,0px))] md:[--lb-inset-x:4.5rem]",
          className,
        )}
        {...props}
      />
    </LightboxPortal>
  );
}

function LightboxSlides({ className, ...props }: ComponentProps<typeof LightboxPrimitive.Slides>) {
  return (
    <LightboxPrimitive.Slides
      data-slot="lightbox-slides"
      className={cn("flex-1 scrollbar-none gap-4 md:gap-0", className)}
      {...props}
    />
  );
}

function LightboxSlide({ className, ...props }: ComponentProps<typeof LightboxPrimitive.Slide>) {
  return (
    <LightboxPrimitive.Slide
      data-slot="lightbox-slide"
      className={cn(
        "h-full min-w-full flex-[0_0_100%] px-(--lb-inset-x) pt-(--lb-inset-top) pb-(--lb-inset-bottom)",
        className,
      )}
      {...props}
    />
  );
}

function LightboxItem(props: ComponentProps<typeof LightboxPrimitive.Item>) {
  return <LightboxPrimitive.Item data-slot="lightbox-item" {...props} />;
}

function LightboxZoom({ className, ...props }: ComponentProps<typeof LightboxPrimitive.Zoom>) {
  return (
    <LightboxPrimitive.Zoom
      data-slot="lightbox-zoom"
      className={cn("cursor-zoom-in", className)}
      {...props}
    />
  );
}

function LightboxMedia({ className, ...props }: ComponentProps<typeof LightboxPrimitive.Media>) {
  return (
    <LightboxPrimitive.Media
      data-slot="lightbox-media"
      className={cn("overflow-hidden md:rounded-xl", className)}
      {...props}
    />
  );
}

function LightboxHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="lightbox-header"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 z-10 flex h-(--lb-inset-top) items-center justify-end gap-2 px-3 pt-[env(safe-area-inset-top,0px)] *:pointer-events-auto",
        className,
      )}
      {...props}
    />
  );
}

function LightboxFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="lightbox-footer"
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-(--lb-inset-bottom) flex-col items-center justify-center gap-3 px-4 pb-[env(safe-area-inset-bottom,0px)] text-center *:pointer-events-auto",
        className,
      )}
      {...props}
    />
  );
}

function LightboxClose({
  variant = "secondary",
  size = "icon",
  children,
  ...props
}: ComponentProps<typeof LightboxPrimitive.Close> & ButtonStyleProps) {
  return (
    <LightboxPrimitive.Close
      data-slot="lightbox-close"
      render={<Button variant={variant} size={size} />}
      {...props}
    >
      {children ?? (
        <>
          <XIcon />
          <span className="sr-only">Close</span>
        </>
      )}
    </LightboxPrimitive.Close>
  );
}

function LightboxZoomIn({
  variant = "secondary",
  size = "icon",
  children,
  ...props
}: ComponentProps<typeof LightboxPrimitive.ZoomIn> & ButtonStyleProps) {
  return (
    <LightboxPrimitive.ZoomIn
      data-slot="lightbox-zoom-in"
      render={<Button variant={variant} size={size} />}
      {...props}
    >
      {children ?? (
        <>
          <ZoomInIcon />
          <span className="sr-only">Zoom in</span>
        </>
      )}
    </LightboxPrimitive.ZoomIn>
  );
}

function LightboxZoomOut({
  variant = "secondary",
  size = "icon",
  children,
  ...props
}: ComponentProps<typeof LightboxPrimitive.ZoomOut> & ButtonStyleProps) {
  return (
    <LightboxPrimitive.ZoomOut
      data-slot="lightbox-zoom-out"
      render={<Button variant={variant} size={size} />}
      {...props}
    >
      {children ?? (
        <>
          <ZoomOutIcon />
          <span className="sr-only">Zoom out</span>
        </>
      )}
    </LightboxPrimitive.ZoomOut>
  );
}

function LightboxPrevious({
  className,
  variant = "secondary",
  size = "icon",
  children,
  ...props
}: ComponentProps<typeof LightboxPrimitive.Previous> & ButtonStyleProps) {
  return (
    <LightboxPrimitive.Previous
      data-slot="lightbox-previous"
      render={<Button variant={variant} size={size} />}
      className={cn("absolute inset-s-4 top-1/2 z-10 -translate-y-1/2 max-md:hidden", className)}
      {...props}
    >
      {children ?? (
        <>
          <ChevronLeftIcon />
          <span className="sr-only">Previous</span>
        </>
      )}
    </LightboxPrimitive.Previous>
  );
}

function LightboxNext({
  className,
  variant = "secondary",
  size = "icon",
  children,
  ...props
}: ComponentProps<typeof LightboxPrimitive.Next> & ButtonStyleProps) {
  return (
    <LightboxPrimitive.Next
      data-slot="lightbox-next"
      render={<Button variant={variant} size={size} />}
      className={cn("absolute inset-e-4 top-1/2 z-10 -translate-y-1/2 max-md:hidden", className)}
      {...props}
    >
      {children ?? (
        <>
          <ChevronRightIcon />
          <span className="sr-only">Next</span>
        </>
      )}
    </LightboxPrimitive.Next>
  );
}

export {
  createLightboxHandle,
  Lightbox,
  LightboxBackdrop,
  LightboxClose,
  LightboxContent,
  LightboxFooter,
  LightboxHeader,
  LightboxItem,
  LightboxMedia,
  LightboxNext,
  LightboxPortal,
  LightboxPrevious,
  LightboxSlide,
  LightboxSlides,
  LightboxTrigger,
  LightboxZoom,
  LightboxZoomIn,
  LightboxZoomOut,
};
export type { LightboxHandle };
export default Lightbox;
