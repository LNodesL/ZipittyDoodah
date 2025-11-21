import { Button } from "@/components/ui/button";
import { Download, Loader2, Archive, RotateCcw } from "lucide-react";

interface ZipActionsProps {
  onCreateZip: () => void;
  onDownload: () => void;
  onReset: () => void;
  isProcessing: boolean;
  hasFiles: boolean;
  hasZip: boolean;
}

export const ZipActions = ({
  onCreateZip,
  onDownload,
  onReset,
  isProcessing,
  hasFiles,
  hasZip,
}: ZipActionsProps) => {
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        onClick={onCreateZip}
        disabled={!hasFiles || isProcessing}
        className="flex-1 min-w-[200px] bg-gradient-warm hover:opacity-90 transition-smooth shadow-glow"
        size="lg"
      >
        {isProcessing ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Creating Archive...
          </>
        ) : (
          <>
            <Archive className="w-5 h-5 mr-2" />
            Create ZIP Archive
          </>
        )}
      </Button>

      {hasZip && (
        <>
          <Button
            onClick={onDownload}
            disabled={isProcessing}
            variant="default"
            size="lg"
            className="flex-1 min-w-[200px]"
          >
            <Download className="w-5 h-5 mr-2" />
            Download ZIP
          </Button>
          
          <Button
            onClick={onReset}
            disabled={isProcessing}
            variant="outline"
            size="lg"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Reset
          </Button>
        </>
      )}
    </div>
  );
};
