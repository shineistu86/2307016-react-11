import React, {useEffect} from 'react'

const WithCleaneUp = () => {
    useEffect(() => {
        const id = setInterval(() => {
            console.log("tick dengan cleane up");
        }, 1000);
        return () => {
            clearInterval(id)
            console.log("clean up dijalankan")
        }
    })
    return (
    <div>
    <p>KOMPONEN DENGAN CLEAN UP AKTIV</p>
    </div>
)
}

export default WithCleaneUp
