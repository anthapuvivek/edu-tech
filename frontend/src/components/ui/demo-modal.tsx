import { Dialog, DialogContent, DialogOverlay } from "@/components/ui/dialog";
import DemoBookingForm from "@/components/sections/DemoBookingForm";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DemoModal = ({ isOpen, onClose }: DemoModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogOverlay className="fixed inset-0 bg-black/50 z-50" />
      <DialogContent className="fixed left-1/2 top-1/2 z-50 w-full max-w-4xl -translate-x-1/2 -translate-y-1/2 bg-background p-0 shadow-lg sm:rounded-lg">
        <div className="max-h-[90vh] overflow-y-auto">
          <DemoBookingForm onClose={onClose} />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DemoModal;
