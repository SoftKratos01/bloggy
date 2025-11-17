
const Quotes = ({qs}) => {
  console.log(qs)

  return (
    <div className='row text-center'>
        <div className="col-md-12">
            <h1>Quotes</h1>
        </div>
        <div className="col-12">
          <div className="row">
            {
              qs && qs.map(function(q){
                return (
                  <div className="col-md-6" key={q.id}>
                    <h3>{q.title}</h3>
                    <p>{q.summary}</p>
                    <p className="small">{q.poster}</p>
                  </div>
                )

              })
            }
          </div>
        </div>
    </div>
  )
}

export default Quotes