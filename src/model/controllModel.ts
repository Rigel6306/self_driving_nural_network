
class Controlls {

    forward :boolean;
    left:boolean;
    right:boolean;
    revers:boolean;
    constructor(){  

        this.forward=false;
        this.left=false;
        this.right=false;
        this.revers=false;
        this.#addKeyboardListners()
    }
    #addKeyboardListners (){
        document.onkeydown = (e)=>{
            switch(e.key){
                case "ArrowLeft":
                    this.left =true
                    break;
                case "ArrowRight":
                    this.right=true
                    break;
                case "ArrowUp":
                    this.forward=true
                    break;
                case "ArrowDown":
                    this.revers=true
                    break;
            }
          console.table(this)
        }
        document.onkeyup = (e)=>{
               switch(e.key){
                case "ArrowLeft":
                    this.left =false
                    break;
                case "ArrowRight":
                    this.right=false
                    break;
                case "ArrowUp":
                    this.forward=false
                    break;
                case "ArrowDown":
                    this.revers=false
                    break;
            }
            console.table(this)
        }
    }

}

export default Controlls