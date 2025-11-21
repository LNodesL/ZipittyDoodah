import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Lock, FileArchive } from "lucide-react";

interface ZipOptionsProps {
  filename: string;
  onFilenameChange: (value: string) => void;
  password: string;
  onPasswordChange: (value: string) => void;
  disabled?: boolean;
}

export const ZipOptions = ({
  filename,
  onFilenameChange,
  password,
  onPasswordChange,
  disabled = false,
}: ZipOptionsProps) => {
  return (
    <div className="space-y-4 p-6 bg-card rounded-xl border border-border">
      <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
        <FileArchive className="w-5 h-5 text-primary" />
        Archive Options
      </h3>
      
      <div className="space-y-2">
        <Label htmlFor="filename" className="text-sm font-medium text-foreground">
          Filename (optional)
        </Label>
        <div className="relative">
          <Input
            id="filename"
            type="text"
            placeholder="archived"
            value={filename}
            onChange={(e) => onFilenameChange(e.target.value)}
            className="pr-12"
            disabled={disabled}
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            .zip
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          Leave blank to use default filename
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password" className="text-sm font-medium text-foreground flex items-center gap-2">
          <Lock className="w-4 h-4 text-primary" />
          Password (optional)
        </Label>
        <Input
          id="password"
          type="password"
          placeholder="Enter password for protection"
          value={password}
          onChange={(e) => onPasswordChange(e.target.value)}
          disabled={disabled}
        />
        <p className="text-xs text-muted-foreground">
          Add AES-256 encryption password protection to your archive
        </p>
      </div>
    </div>
  );
};
