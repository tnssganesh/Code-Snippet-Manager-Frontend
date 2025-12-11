import MySnippets from "./MySnippets";

const SyntaxHighlighter = ({ code, language }) => {
    return (
        <div className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-700">
            <div className="flex items-center p-3 bg-gray-900 border-b border-gray-700">
                <div className="flex space-x-2">
                    <span className="w-3 h-3 bg-red-500 rounded-full shadow-md"></span>
                    <span className="w-3 h-3 bg-yellow-500 rounded-full shadow-md"></span>
                    <span className="w-3 h-3 bg-green-500 rounded-full shadow-md"></span>
                </div>
                <p className="flex-1 text-center text-sm font-mono text-gray-400">
                    {`// ${language.toUpperCase()} Snippet`}
                </p>
            </div>
            <pre 
                className="p-6 text-sm overflow-x-auto font-mono leading-relaxed whitespace-pre-wrap"
                style={{ backgroundColor: '#282c34', color: '#abb2bf' }}
            >
                <code>
                    {code}
                </code>
            </pre>
        </div>
    );
};

export default MySnippets;