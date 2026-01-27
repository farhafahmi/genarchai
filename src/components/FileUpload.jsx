import { useState } from 'react';

const FileUpload = ({ onFileSelect, disabled }) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = (e) => {
        e.preventDefault();
        if (!disabled) {
            setIsDragging(true);
        }
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);

        if (disabled) return;

        const files = e.dataTransfer.files;
        if (files && files[0]) {
            onFileSelect(files[0]);
        }
    };

    const handleFileChange = (e) => {
        const files = e.target.files;
        if (files && files[0]) {
            onFileSelect(files[0]);
        }
    };

    return (
        <div
            className={`
        relative border-2 border-dashed rounded-xl p-12 text-center transition-smooth
        ${isDragging ? 'border-accent-500 bg-accent-50' : 'border-gray-300 bg-white'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-primary-600 hover:bg-blue-50'}
      `}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <input
                type="file"
                id="file-upload"
                className="hidden"
                accept=".png,.jpg,.jpeg"
                onChange={handleFileChange}
                disabled={disabled}
            />

            <label
                htmlFor="file-upload"
                className={`flex flex-col items-center justify-center ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
            >
                {/* Upload Icon */}
                <svg
                    className={`w-16 h-16 mb-4 transition-smooth ${isDragging ? 'text-accent-500' : 'text-gray-400'}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                </svg>

                <p className="text-lg font-semibold text-gray-700 mb-2">
                    {isDragging ? 'Drop your floor plan here' : 'Upload 2D Floor Plan'}
                </p>
                <p className="text-sm text-gray-500 mb-4">
                    Drag and drop or click to browse
                </p>
                <p className="text-xs text-gray-400">
                    Supports: PNG, JPG, JPEG (max 10MB)
                </p>
            </label>

            {/* Decorative corner accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary-600 rounded-tl-xl"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary-600 rounded-tr-xl"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary-600 rounded-bl-xl"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary-600 rounded-br-xl"></div>
        </div>
    );
};

export default FileUpload;
