
class Road{

    x:number;
    width:number;
    laneCount:number
    left:number
    right:number
    bottom:number
    top:number
    constructor (x:number,width:number,laneConunt:number){
        this.x = x
        this.width=width
        this.laneCount= laneConunt;

        this.left =x-width/2
        this.right =x+width/2
        const infinity =10000000000
        this.top=-infinity
        this.bottom = infinity
    }

    draw(ctx:CanvasRenderingContext2D){

        ctx.lineWidth = 5
        ctx.strokeStyle="white"
        ctx.beginPath();
        ctx.moveTo(this.left,this.top)
        ctx.lineTo(this.left,this.bottom)
        ctx.stroke()

         ctx.beginPath();
        ctx.moveTo(this.right,this.top)
        ctx.lineTo(this.right,this.bottom)
        ctx.stroke()
        
    }
}

export default Road