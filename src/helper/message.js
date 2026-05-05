const message = {};

message.succes = (res,status,data,message)=>{
    res.status(status).json({
        message,
        data
    })
}

message.error = (res,status,message,data) => {
    res.status(status).json({
        message,
        data
    })
}

module.exports = message;