abstract class takePhoto{
    constructor(
        public cameraMode: string,
        public filter: string
    ){}
    abstract getSepia(): void  //abstract methods are compulsory 


}

// const rj = new takePhoto('test', 'Test') // you can't make new object from abstract class but can make objects from the class it is inherited it like below

class Instagram extends takePhoto{

    constructor(
        cameraMode: string,
        filter: string,
        burstPhotoes: number
    ){
        super(cameraMode, filter)
    }
    getSepia(): void {
        console.log("Sepia");
    }
}