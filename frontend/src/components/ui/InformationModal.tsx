import type { ReactNode } from "react";
import { Button } from "./Button";
import { Modal } from "./Modal";

export interface InformationModalProps {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
  closeText?: string;
}

export function InformationModal({
  open,
  title,
  children,
  onClose,
  closeText = "Close",
}: InformationModalProps) {
  return (
    <Modal open={open} title={title} onClose={onClose}>
      <div className="space-y-4 text-sm leading-relaxed text-muted">
        {children}
      </div>
      <div className="mt-6 flex justify-end">
        <Button variant="dark" size="sm" onClick={onClose}>
          {closeText}
        </Button>
      </div>
    </Modal>
  );
}
