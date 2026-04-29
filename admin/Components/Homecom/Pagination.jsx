import React from 'react'

const Pagination = ({ data, page, handlePrev, handleNext }) => {
    if (!data || data.pages <= 0) return null;

    return (
        <div className="flex justify-between items-center mt-6 px-4 py-3 bg-white/30 backdrop-blur-sm rounded-xl shadow-sm border border-white/40">
            <button 
                onClick={handlePrev}
                disabled={!data.hasPrevious}
                className={`px-4 py-2 rounded-lg! font-medium transition-all ${
                    data.hasPrevious 
                    ? 'bg-blue-500 text-white hover:bg-blue-600 hover:shadow-md' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
            >
                Previous
            </button>
            
            <span className="text-gray-700 font-medium">
                Page {page} of {data.pages || 1}
            </span>

            <button 
                onClick={handleNext}
                disabled={!data.hasNext}
                className={`px-4 py-2 rounded-lg! font-medium transition-all ${
                    data.hasNext 
                    ? 'bg-blue-500 text-white hover:bg-blue-600 hover:shadow-md' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
            >
                Next
            </button>
        </div>
    )
}

export default Pagination
