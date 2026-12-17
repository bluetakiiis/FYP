"use client";

import { InformationModal } from "@/components/ui/InformationModal";

export type LegalTopic = "terms" | "privacy" | null;

export default function AccountLegalModals({
  topic,
  onClose,
}: {
  topic: LegalTopic;
  onClose: () => void;
}) {
  return (
    <>
      <InformationModal
        open={topic === "terms"}
        title="Terms and Conditions"
        onClose={onClose}
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
          LeafLine account
        </p>
        <h3 className="font-semibold text-text">Using LeafLine</h3>
        <p>
          LeafLine provides a preliminary indication of possible plant disease.
          It is not a substitute for a qualified plant professional.
        </p>
        <h3 className="font-semibold text-text">Your responsibility</h3>
        <p>
          Use your own images, and confirm any treatment decision before acting
          on a result.
        </p>
      </InformationModal>

      <InformationModal
        open={topic === "privacy"}
        title="Privacy Policy"
        onClose={onClose}
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
          LeafLine account
        </p>
        <h3 className="font-semibold text-text">Your photo stays yours</h3>
        <p>
          Photos are used for the initial check and are not saved to LeafLine
          history.
        </p>
        <h3 className="font-semibold text-text">Optional context</h3>
        <p>
          A second opinion and weather context are optional. Only choose them
          when you want that additional information.
        </p>
      </InformationModal>
    </>
  );
}
