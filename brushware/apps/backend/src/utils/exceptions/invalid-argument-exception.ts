class InvalidArgumentException extends Error {
    constructor(message?: string ){
        super(message || "Invalid argument")
        this.name = "InvalidArgumentException"
    }
}

export default InvalidArgumentException;