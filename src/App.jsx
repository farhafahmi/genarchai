import { useState, useRef } from 'react';
import FileUpload from './components/FileUpload';
import LoadingState from './components/LoadingState';
import ResultDisplay from './components/ResultDisplay';
import PromptSuggestions from './components/PromptSuggestions';
import ErrorMessage from './components/ErrorMessage';
import { generateExteriorDesign, fileToBase64, validateFile } from './services/imagenService';

function App() {
    // State management
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [generatedImage, setGeneratedImage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [loadingStage, setLoadingStage] = useState(0);
    const [error, setError] = useState(null);
    const [customPrompt, setCustomPrompt] = useState('');
    const [generationHistory, setGenerationHistory] = useState([]);

    const fileInputRef = useRef(null);

    // Get API key from environment variable
    const apiKey = import.meta.env.VITE_GOOGLE_AI_API_KEY;

    // Handle file selection
    const handleFileSelect = (file) => {
        setError(null);

        // Validate file
        const validation = validateFile(file);
        if (!validation.isValid) {
            setError(validation.error);
            return;
        }

        setSelectedFile(file);

        // Create preview URL
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);

        // Reset generated image
        setGeneratedImage(null);
    };

    // Handle prompt suggestion selection
    const handlePromptSelect = (prompt) => {
        setCustomPrompt(prompt);
    };

    // Load sample floor plan for testing
    const handleLoadSample = () => {
        setError('Sample floor plan loading is not yet implemented. Please upload your own floor plan image.');
    };

    // Simulate loading stages
    const simulateLoadingStages = () => {
        setLoadingStage(0);
        const stages = [0, 1, 2, 3, 4];
        let currentStageIndex = 0;

        const interval = setInterval(() => {
            currentStageIndex++;
            if (currentStageIndex < stages.length) {
                setLoadingStage(stages[currentStageIndex]);
            } else {
                clearInterval(interval);
            }
        }, 1500);

        return () => clearInterval(interval);
    };

    // Handle image generation
    const handleGenerate = async () => {
        if (!selectedFile) {
            setError('Please upload a floor plan image first.');
            return;
        }

        if (!apiKey) {
            setError('API key not found. Please create a .env file with VITE_GOOGLE_AI_API_KEY.');
            return;
        }

        setIsLoading(true);
        setError(null);
        setGeneratedImage(null);

        const cleanupStages = simulateLoadingStages();

        try {
            // Convert file to base64
            const base64Image = await fileToBase64(selectedFile);

            // Generate exterior design
            const resultImageUrl = await generateExteriorDesign(
                base64Image,
                apiKey,
                customPrompt
            );

            setGeneratedImage(resultImageUrl);

            // Add to generation history
            const historyEntry = {
                id: Date.now(),
                timestamp: new Date().toISOString(),
                inputImage: previewUrl,
                outputImage: resultImageUrl,
                prompt: customPrompt || 'Default architectural visualization',
            };
            setGenerationHistory([historyEntry, ...generationHistory]);

        } catch (err) {
            setError(err.message || 'Failed to generate 3D exterior. Please try again.');
            console.error('Generation error:', err);
        } finally {
            cleanupStages();
            setIsLoading(false);
        }
    };

    // Handle image download
    const handleDownload = (filename) => {
        if (!generatedImage) return;

        const link = document.createElement('a');
        link.href = generatedImage;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Reset to initial state
    const handleReset = () => {
        setSelectedFile(null);
        setPreviewUrl(null);
        setGeneratedImage(null);
        setError(null);
        setCustomPrompt('');
        setLoadingStage(0);
    };

    // Regenerate with same or different prompt
    const handleRegenerate = () => {
        setGeneratedImage(null);
        handleGenerate();
    };

    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="glass sticky top-0 z-50 shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-primary-800 flex items-center">
                                <svg className="w-10 h-10 mr-3 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                                GenArchAI
                            </h1>
                            <p className="text-sm text-gray-600 mt-1 ml-13">
                                Design Generation Module - Transform 2D Floor Plans into 3D Exteriors
                            </p>
                        </div>
                        {/* Info button */}
                        <button
                            onClick={() => setError(null)}
                            className="p-2 rounded-full hover:bg-gray-100 transition-smooth"
                            title="About"
                        >
                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Error Message */}
                {error && (
                    <div className="mb-6">
                        <ErrorMessage message={error} onDismiss={() => setError(null)} />
                    </div>
                )}

                {/* Main workflow */}
                <div className="space-y-8">
                    {/* Step 1: Upload or show preview */}
                    {!previewUrl ? (
                        <div className="glass rounded-2xl p-8 shadow-xl">
                            <h2 className="text-2xl font-bold text-primary-800 mb-6 flex items-center">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-600 text-white text-sm font-bold mr-3">1</span>
                                Upload Floor Plan
                            </h2>
                            <FileUpload onFileSelect={handleFileSelect} disabled={isLoading} />

                            {/* Sample button */}
                            <div className="text-center mt-6">
                                <button
                                    onClick={handleLoadSample}
                                    disabled={isLoading}
                                    className="text-sm text-primary-600 hover:text-primary-800 font-medium underline transition-smooth"
                                >
                                    Load Sample Floor Plan for Testing
                                </button>
                            </div>
                        </div>
                    ) : (
                        <>
                            {/* Preview uploaded image */}
                            <div className="glass rounded-2xl p-8 shadow-xl">
                                <h2 className="text-2xl font-bold text-primary-800 mb-6 flex items-center justify-between">
                                    <span className="flex items-center">
                                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-600 text-white text-sm font-bold mr-3">1</span>
                                        Uploaded Floor Plan
                                    </span>
                                    <button
                                        onClick={handleReset}
                                        className="text-sm text-gray-600 hover:text-red-600 font-medium transition-smooth"
                                    >
                                        Change Image
                                    </button>
                                </h2>
                                <div className="max-w-2xl mx-auto">
                                    <img
                                        src={previewUrl}
                                        alt="Uploaded floor plan preview"
                                        className="w-full rounded-lg shadow-lg border-2 border-gray-200"
                                    />
                                    <p className="text-sm text-gray-500 mt-3 text-center">
                                        {selectedFile?.name} ({(selectedFile?.size / 1024).toFixed(2)} KB)
                                    </p>
                                </div>
                            </div>

                            {/* Step 2: Customize prompt */}
                            {!isLoading && !generatedImage && (
                                <div className="glass rounded-2xl p-8 shadow-xl">
                                    <h2 className="text-2xl font-bold text-primary-800 mb-6 flex items-center">
                                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-600 text-white text-sm font-bold mr-3">2</span>
                                        Customize Style (Optional)
                                    </h2>

                                    {/* Prompt suggestions */}
                                    <PromptSuggestions
                                        onSelect={handlePromptSelect}
                                        disabled={isLoading}
                                    />

                                    {/* Custom prompt input */}
                                    <div className="mt-6">
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Custom Architectural Prompt
                                        </label>
                                        <textarea
                                            value={customPrompt}
                                            onChange={(e) => setCustomPrompt(e.target.value)}
                                            placeholder="Enter your custom prompt or select a suggestion above..."
                                            disabled={isLoading}
                                            rows={4}
                                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-600 focus:outline-none transition-smooth resize-none"
                                        />
                                        <p className="text-xs text-gray-500 mt-2">
                                            Leave empty to use the default architectural visualization prompt
                                        </p>
                                    </div>

                                    {/* Generate button */}
                                    <div className="mt-8 text-center">
                                        <button
                                            onClick={handleGenerate}
                                            disabled={isLoading}
                                            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white text-lg font-bold rounded-lg hover:from-primary-700 hover:to-accent-700 transition-smooth shadow-xl hover:shadow-2xl transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                            </svg>
                                            Generate 3D Exterior
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Loading state */}
                            {isLoading && (
                                <div className="glass rounded-2xl p-8 shadow-xl">
                                    <LoadingState stage={loadingStage} />
                                </div>
                            )}

                            {/* Results */}
                            {generatedImage && !isLoading && (
                                <div className="glass rounded-2xl p-8 shadow-xl">
                                    <h2 className="text-2xl font-bold text-accent-800 mb-6 flex items-center">
                                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent-600 text-white text-sm font-bold mr-3">✓</span>
                                        Results
                                    </h2>
                                    <ResultDisplay
                                        inputImage={previewUrl}
                                        outputImage={generatedImage}
                                        onDownload={handleDownload}
                                        onReset={handleReset}
                                        onRegenerate={handleRegenerate}
                                    />
                                </div>
                            )}

                            {/* Generation History */}
                            {generationHistory.length > 0 && !isLoading && (
                                <div className="glass rounded-2xl p-8 shadow-xl">
                                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                                        Generation History ({generationHistory.length})
                                    </h2>
                                    <div className="space-y-4 max-h-96 overflow-y-auto">
                                        {generationHistory.map((entry) => (
                                            <div key={entry.id} className="bg-white rounded-lg p-4 shadow border border-gray-200">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-xs text-gray-500">
                                                        {new Date(entry.timestamp).toLocaleString()}
                                                    </span>
                                                    <span className="text-xs bg-accent-100 text-accent-800 px-2 py-1 rounded">
                                                        Completed
                                                    </span>
                                                </div>
                                                <p className="text-sm text-gray-700 line-clamp-2">
                                                    {entry.prompt}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </main>

            {/* Footer */}
            <footer className="mt-16 py-8 border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-center text-sm text-gray-500">
                        GenArchAI Design Generation Module - Powered by Google AI Studio Gemini API
                    </p>
                    <p className="text-center text-xs text-gray-400 mt-2">
                        Transform your architectural visions into reality
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default App;
