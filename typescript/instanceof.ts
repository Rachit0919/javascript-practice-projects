function logValue(x: Date | string){
    if(x instanceof Date){
        console.log(x.toUTCString());
    }
    else console.log(x.toUpperCase());
}

type Fish = {swim: () => void}
type Bird = {fly: () => void}

function isFish(pet: Fish | Bird): pet is Fish{
    return (pet as Fish).swim!== undefined
}

function getFood(pet: Fish | Bird){
    if (isFish(pet)) {
        pet 
        return "fish Food"
    }

    else{
        pet 
        return "Bird Food "
    }
}



//discrimated union and exhaustiveness checking with never video


interface Circle{
    kind: "circle"
    radius: number
}
interface Square{
    kind: "square"
    side: number
}
interface Rectange{
    kind: "rectangle"
    length: number
    width: number
}


type Shape = Circle | Square  | Rectange
function getTrueShape(shape: Shape){
    if (shape.kind === "circle") {
        return Math.PI*shape.radius **2
    }
    return shape.side **2
}

function getArea(shape: Shape){
    switch(shape.kind){
        case "circle":
            return Math.PI*shape.radius **2
            break
        case "square":
            return  shape.side **2
            break
        case "rectangle":
            return shape.length * shape.width

            default:
                const _defaultforShape: never = shape 
                return _defaultforShape

    }
}
