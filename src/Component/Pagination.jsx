import "./Pagination.css";
export default function Pagination({currentPage, totalPage, onPrev,onNext,postPerPage,onPageSizeChange}){

    const isNextDisabled = totalPage <= 1 || currentPage === totalPage;
    return(
        <>
        <div className="pagination-ui">
            <select value={postPerPage}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="drop-down"
        >
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="30">25</option>
                <option value="35">35</option>
            </select>
  <button 
        className="page-btn"
        onClick={onPrev}
        disabled={currentPage==1}
    >
        PREV
    </button>
  <span className="page-text">{currentPage} to {totalPage}</span>
  <button 
        className="page-btn"
        onClick={onNext}
        disabled={isNextDisabled}
   >
        NEXT</button>
</div>
        </>

    );
}