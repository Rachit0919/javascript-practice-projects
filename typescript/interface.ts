interface user {
    dbId: number,
    email: string,
    userId: number,
    googleId?: string 
    // startTrail: () => string // one way
    startTrail(): string
    getCoupon(couponname: string):number
}

interface user{
    githubToken?: string
}


interface admin extends user{
    role: "admin" | "ta" | "learner"
}
const rachit: admin = {
    dbId: 22, email: "rachit@joshi.com", userId: 2211,
    githubToken: "github",
    role:"admin",
    startTrail: () =>{
        return "trail started"
    }, 
    getCoupon:(name: "rachit0919")
}


rachit.email = "rachit@rj.com"