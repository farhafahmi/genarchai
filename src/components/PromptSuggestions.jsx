const PromptSuggestions = ({ onSelect, disabled }) => {
    const suggestions = [
        {
            id: 1,
            title: 'Modern Minimalist',
            prompt: 'Transform this 2D floor plan into a modern minimalist 3D exterior with clean lines, glass facades, concrete materials, flat roof, neutral color palette, and contemporary architectural design',
            icon: '🏢',
        },
        {
            id: 2,
            title: 'Traditional Residential',
            prompt: 'Transform this 2D floor plan into a traditional residential home 3D exterior with brick facade, pitched roof, warm materials, classic windows, welcoming entrance, and timeless architectural style',
            icon: '🏠',
        },
        {
            id: 3,
            title: 'Contemporary Commercial',
            prompt: 'Transform this 2D floor plan into a contemporary commercial building 3D exterior with sleek design, metal and glass materials, modern entrance, professional appearance, and innovative architectural elements',
            icon: '🏛️',
        },
        {
            id: 4,
            title: 'Sustainable Eco-Friendly',
            prompt: 'Transform this 2D floor plan into a sustainable eco-friendly 3D exterior with green roof, solar panels, natural materials, large windows for natural light, garden integration, and environmentally conscious design',
            icon: '🌿',
        },
        {
            id: 5,
            title: 'Luxury Villa',
            prompt: 'Transform this 2D floor plan into a luxury villa 3D exterior with elegant design, high-end materials, grand entrance, sophisticated architecture, premium finishes, and upscale residential features',
            icon: '🏰',
        },
        {
            id: 6,
            title: 'Industrial Modern',
            prompt: 'Transform this 2D floor plan into an industrial modern 3D exterior with exposed materials, metal accents, large windows, urban style, geometric shapes, and contemporary industrial architecture',
            icon: '🏗️',
        },
    ];

    return (
        <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-700">
                Quick Style Suggestions
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {suggestions.map((suggestion) => (
                    <button
                        key={suggestion.id}
                        onClick={() => onSelect(suggestion.prompt)}
                        disabled={disabled}
                        className={`
              p-4 rounded-lg border-2 text-left transition-smooth
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-primary-600 hover:bg-blue-50 hover:shadow-md transform hover:-translate-y-1'}
              border-gray-200 bg-white
            `}
                    >
                        <div className="flex items-start space-x-3">
                            <span className="text-2xl flex-shrink-0">{suggestion.icon}</span>
                            <div>
                                <h4 className="font-semibold text-gray-800 text-sm mb-1">
                                    {suggestion.title}
                                </h4>
                                <p className="text-xs text-gray-500 line-clamp-2">
                                    {suggestion.prompt.slice(0, 80)}...
                                </p>
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default PromptSuggestions;
