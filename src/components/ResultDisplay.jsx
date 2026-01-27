const ResultDisplay = ({ inputImage, outputImage, onDownload, onReset, onRegenerate }) => {
    const handleDownload = () => {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
        const filename = `genarchai-3d-exterior-${timestamp}.png`;
        onDownload(filename);
    };

    return (
        <div className="space-y-6 fade-in">
            {/* Action buttons */}
            <div className="flex flex-wrap gap-3 justify-center">
                <button
                    onClick={handleDownload}
                    className="inline-flex items-center px-6 py-3 bg-accent-600 text-white font-semibold rounded-lg hover:bg-accent-700 transition-smooth shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download Image
                </button>

                <button
                    onClick={onRegenerate}
                    className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-smooth shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Generate New Design
                </button>

                <button
                    onClick={onReset}
                    className="inline-flex items-center px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-smooth shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Start Over
                </button>
            </div>

            {/* Side-by-side comparison on desktop, stacked on mobile */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Input Image */}
                <div className="glass rounded-xl p-6 shadow-xl">
                    <h3 className="text-lg font-bold text-primary-800 mb-4 flex items-center">
                        <svg className="w-6 h-6 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Input Floor Plan
                    </h3>
                    <div className="relative rounded-lg overflow-hidden bg-gray-100 border-2 border-gray-200">
                        <img
                            src={inputImage}
                            alt="Input 2D Floor Plan"
                            className="w-full h-auto object-contain"
                        />
                    </div>
                </div>

                {/* Output Image */}
                <div className="glass rounded-xl p-6 shadow-xl">
                    <h3 className="text-lg font-bold text-accent-800 mb-4 flex items-center">
                        <svg className="w-6 h-6 mr-2 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        Generated 3D Exterior
                    </h3>
                    <div className="relative rounded-lg overflow-hidden bg-gray-100 border-2 border-accent-200">
                        <img
                            src={outputImage}
                            alt="Generated 3D Exterior"
                            className="w-full h-auto object-contain"
                        />
                        {/* Success badge */}
                        <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                            ✓ Generated
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResultDisplay;
