import * as React from "react";
import { useMediaQuery } from "@treeshake-bug/ui/hooks/use-media-query";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@treeshake-bug/ui/components/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@treeshake-bug/ui/components/drawer";

type Options = { isDrawer: boolean; isDialog: boolean };

export function ResponsiveDialog({
  trigger,
  title,
  description,
  children,
}: {
  trigger: React.ReactNode;
  title: (Comp: React.ComponentType<any>, options: Options) => React.ReactNode;
  description?: (
    Comp: React.ComponentType<any>,
    options: Options
  ) => React.ReactNode;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>{trigger}</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            {title(DialogTitle as any, { isDrawer: false, isDialog: true })}
            {description?.(DialogDescription as any, {
              isDrawer: false,
              isDialog: true,
            })}
          </DialogHeader>
          {children}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>{trigger}</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          {title(DrawerTitle as any, { isDrawer: true, isDialog: false })}
          {description?.(DrawerDescription as any, {
            isDrawer: true,
            isDialog: false,
          })}
        </DrawerHeader>
        {children}
      </DrawerContent>
    </Drawer>
  );
}
