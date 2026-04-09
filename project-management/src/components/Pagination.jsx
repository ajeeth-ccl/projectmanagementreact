

export default function Pagination({page,setPage,limit,total}){
    const totalPages = Math.ceil(total/limit)

    return(
        <div className="page-buttons">
            <button onClick={()=>setPage(page-1)} className="prev-button"
                disabled={page === 1}>Prev</button>

                <span>{page} of {totalPages}</span>
                <button onClick={()=>setPage(page+1)} className="next-button"
                    disabled = { page === totalPages}>Next</button>
        </div>
    )

}