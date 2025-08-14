import React from "react";

interface PaginationProps {
    currentPage: number;
    onPageChange: (newPage: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({currentPage, onPageChange}) => {
    return (
        <div className="flex justify-center gap-4 mt-6">
            <button
            onClick={() => onPageChange(currentPage -1)}
            disabled={currentPage === 0}
            className="px-4 py-2 bg-gray-300 rounded disabled: opacity-50 hover:bg-gray-400">
                Anterior
            </button>

        <span className="Self-center font-semibold"> Pagina {currentPage + 1} </span>

        <button
        onClick={()=> onPageChange(currentPage +1)}
        className="px-4 py-2 bg-gray-300 rounded hover bg-gray-400">
            Siguiente
        </button>
        </div>
    );
};

export default Pagination;