import react from 'react'; 
import '../App.css';
const Pagination = ({ currentPage, totalPages, onPageChange , onNext, onPrev }) => {
    const getPageNumbers = () => {
        const pages =[];
        if(totalPages<=3){
            for(let i=1; i<=totalPages; i++){
                pages.push(i);
            }
        } else {
                let start = Math.max(1, currentPage - 1);
                let end = Math.min(totalPages, currentPage + 1);
                if(currentPage === 1){
                    end = Math.min(totalPages, 3);
                }
                else if(currentPage === totalPages){
                    start = Math.max(1, totalPages - 2);
                }
                        for (let i = start; i <= end; i++){
                            pages.push(i);
                        }
                }
                return pages;
            };
        
            return (
                <div className="pagination">
                    {
                        currentPage > 1 && (
                            <button onClick={onPrev} className="page-btn">
                                Previous
                            </button>
                        )
                    }
                    {
                        getPageNumbers().map(page => (
                            <button 
                                key={page} 
                                onClick={() => onPageChange(page)} 
                                className={`page-btn ${currentPage === page ? 'active' : ''}`}
                            >
                                {page}
                            </button>
                        ))
                    }
                    {
                        currentPage < totalPages && (
                            <button onClick={onNext} className="page-btn">
                                Next
                            </button>
                        )
                    }
            </div>
        )
};
export default Pagination;
