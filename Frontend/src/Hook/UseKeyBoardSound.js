const sound = new Audio('/mouse-click.mp3')

const useKeyboardSound = () =>{
    const playRandomKeyboardSound = () => {
        sound.play().catch(err => console.log("sound hook error",err))
    }
    return{
        playRandomKeyboardSound
    }
}

export default useKeyboardSound