import { useState } from "react";
import * as zip from "@zip.js/zip.js";
import { FileUploadZone } from "@/components/FileUploadZone";
import { ZipOptions } from "@/components/ZipOptions";
import { ZipActions } from "@/components/ZipActions";
import { useToast } from "@/hooks/use-toast";
import { Package } from "lucide-react";

const Index = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [filename, setFilename] = useState("");
  const [password, setPassword] = useState("");
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleFilesAdded = (newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
    toast({
      title: "Files added",
      description: `Added ${newFiles.length} file(s) to your archive`,
    });
  };

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCreateZip = async () => {
    if (files.length === 0) return;

    setIsProcessing(true);
    try {
      // Create a BlobWriter to write the zip file
      const blobWriter = new zip.BlobWriter("application/zip");
      const zipWriter = new zip.ZipWriter(blobWriter);

      // Add all files to the zip with optional password
      for (const file of files) {
        const options: zip.ZipWriterAddDataOptions = {
          level: 9, // Maximum compression
        };

        // Add password if provided
        if (password) {
          options.password = password;
          options.encryptionStrength = 3; // AES-256 encryption
        }

        // Use BlobReader to read the file
        await zipWriter.add(file.name, new zip.BlobReader(file), options);
      }

      // Close the zip writer and get the blob
      const blob = await zipWriter.close();
      setZipBlob(blob);

      toast({
        title: "Archive created!",
        description: password 
          ? `Successfully created password-protected ${filename || 'archived'}.zip with AES-256 encryption` 
          : `Successfully created ${filename || 'archived'}.zip`,
      });
    } catch (error) {
      console.error("Error creating zip:", error);
      toast({
        title: "Error",
        description: "Failed to create archive. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!zipBlob) return;

    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename || 'archived'}.zip`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Downloaded!",
      description: `${filename || 'archived'}.zip has been downloaded`,
    });
  };

  const handleReset = () => {
    setFiles([]);
    setFilename("");
    setPassword("");
    setZipBlob(null);
    toast({
      title: "Reset complete",
      description: "Ready to create a new archive",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-warm flex items-center justify-center shadow-glow">
              <Package className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-foreground tracking-tight">
            ZipittyDoodah
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Create compressed archives right in your browser. No servers, no uploads – your files stay private and secure.
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          <FileUploadZone
            onFilesAdded={handleFilesAdded}
            files={files}
            onRemoveFile={handleRemoveFile}
            disabled={!!zipBlob}
          />

          <ZipOptions
            filename={filename}
            onFilenameChange={setFilename}
            password={password}
            onPasswordChange={setPassword}
            disabled={!!zipBlob}
          />

          <ZipActions
            onCreateZip={handleCreateZip}
            onDownload={handleDownload}
            onReset={handleReset}
            isProcessing={isProcessing}
            hasFiles={files.length > 0}
            hasZip={!!zipBlob}
          />

          {/* Info Card */}
          {zipBlob && (
            <div className="p-6 bg-accent/10 border border-accent/20 rounded-xl">
              <h3 className="text-sm font-semibold text-foreground mb-2">
                Archive Ready
              </h3>
              <p className="text-sm text-muted-foreground">
                Your archive contains {files.length} file(s) and is ready to download.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-sm text-muted-foreground">
          <p>All processing happens in your browser • No data leaves your device</p>
        </div>
      </div>
    </div>
  );
};

export default Index;
