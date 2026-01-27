const LoadingState = ({ stage = 0 }) => {
    const stages = [
        'Uploading floor plan...',
        'Analyzing floor plan...',
        'Generating 3D exterior...',
        'Rendering final design...',
        'Almost done...'
    ];

    const currentStage = stages[Math.min(stage, stages.length - 1)];

    return (
        <div className="flex flex-col items-center justify-center py-16 fade-in">
            {/* Animated loader */}
            <div className="relative mb-8">
                {/* Outer rotating ring */}
                <div className="w-24 h-24 rounded-full border-4 border-gray-200"></div>
                <div className="absolute top-0 left-0 w-24 h-24 rounded-full border-4 border-transparent border-t-primary-600 border-r-primary-600 animate-spin"></div>

                {/* Inner pulsing circle */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-accent-500 pulse-glow"></div>

                {/* Center icon */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <svg
                        className="w-8 h-8 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                        />
                    </svg>
                </div>
            </div>

            {/* Progress text */}
            <div className="text-center">
                <p className="text-xl font-semibold text-primary-800 mb-2">
                    {currentStage}
                </p>
                <p className="text-sm text-gray-500">
                    This may take a few moments
                </p>
            </div>

            {/* Progress bar */}
            <div className="w-64 h-2 bg-gray-200 rounded-full mt-6 overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-primary-600 to-accent-500 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${((stage + 1) / stages.length) * 100}%` }}
                ></div>
            </div>
        </div>
    );
};

export default LoadingState;
