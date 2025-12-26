import React, {useEffect} from 'react'

const NoCleaneUp = () => {
    useEffect (() =>{
        setInterval(() => {
            console.log("tick tanpa cleane up")
        }, 1000)
}, [])
return (
    <div>
        <p>NO CLEAN UP</p>
    </div>

)
}

export default NoCleaneUp
