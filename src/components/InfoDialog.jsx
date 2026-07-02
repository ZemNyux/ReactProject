import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { X } from "lucide-react";

export function InfoDialog({ open, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} className="dialog-root">
      <div className="dialog-backdrop" aria-hidden="true" />
      <div className="dialog-wrap">
        <DialogPanel className="dialog-panel">
          <button className="icon-btn close" onClick={onClose} aria-label="Close"><X /></button>
          <DialogTitle>What City Morgue represents</DialogTitle>
          <p>
            City Morgue mixed underground rap, hardcore punk, metal textures, horror visuals and streetwear chaos.
            Their lyrics often circle violence, alienation, nihilism, revenge, drugs, depression and survival, delivered as shock therapy rather than clean storytelling.
          </p>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
