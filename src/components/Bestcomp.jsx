function Bestcomp({cartdata , changeInfo}) {

    return (
        <div>
            <p>id:{cartdata.id}</p>
            <p>Name:{cartdata.name1}</p>
            <p>age{cartdata.age}</p>

            <button onClick={() => {
                changeInfo({ ... cartdata , 
                    name1:"Rohit"
                })
            }}> change Info</button>

        </div>
    )
}

export default Bestcomp;

