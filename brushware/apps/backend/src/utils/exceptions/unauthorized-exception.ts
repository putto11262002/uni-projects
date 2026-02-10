class UnauthorizedException extends Error {
    constructor(message?: string ){
        super(message || "Unauthenticated")
        this.name = "UnauthenticatedException"
    }
}

export default UnauthorizedException;