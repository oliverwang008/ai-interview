import React, { useRef, ChangeEvent, MouseEvent, useState, useEffect } from 'react';

interface FileUploadButtonProps {
  handleUpload: (file: File) => Promise<void>; // Function to handle upload
  buttonText?: string;
}

const FileUploadButton: React.FC<FileUploadButtonProps> = ({ handleUpload, buttonText = 'Upload Resume (PDF)' }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
      if (selectedFile) {
        setLoading(true);
        handleUpload(selectedFile);
      }
      setLoading(false);
    }, [selectedFile]);

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
        setSelectedFile(event.target.files[0]);
        }
    };

    const handleButtonClick = async (event: MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        if (fileInputRef.current) {
            fileInputRef.current.click(); // Trigger file selection
        }
    };

    return (
        <div>
        <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="application/pdf"
            style={{ display: 'none' }} // Show only if file is selected
        />
        <button
            onClick={handleButtonClick}
            disabled={loading}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
            {loading ? 'Uploading...' : buttonText}
        </button>
        </div>
    );
};

export default FileUploadButton;