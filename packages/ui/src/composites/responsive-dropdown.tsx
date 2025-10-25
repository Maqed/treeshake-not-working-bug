import * as React from "react";
import { useMediaQuery } from "@treeshake-bug/ui/hooks/use-media-query";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/dropdown-menu";
import {
  Drawer,
  DrawerContent,
  DrawerTrigger,
} from "@treeshake-bug/ui/components/drawer";
import { Button } from "../components/button";

export function ResponsiveDropdown({
  items,
  trigger,
}: {
  items: (
    Comp: React.ComponentType<any>,
    options: { isDrawerItem: boolean; isDropdownMenuItem: boolean }
  ) => React.ReactNode;
  trigger: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  if (isDesktop) {
    return (
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
        <DropdownMenuContent>
          {items(
            (props: any) => (
              <DropdownMenuItem {...props} />
            ),
            { isDrawerItem: false, isDropdownMenuItem: true }
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>{trigger}</DrawerTrigger>
      <DrawerContent>
        {items(
          (props: any) => (
            <Button
              variant="outline"
              {...props}
              onClick={() => {
                props.onClick?.();
                setOpen(false);
              }}
            />
          ),
          { isDrawerItem: true, isDropdownMenuItem: false }
        )}
      </DrawerContent>
    </Drawer>
  );
}
