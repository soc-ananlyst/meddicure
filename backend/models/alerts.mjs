import mongoose from "mongoose";


const alertSchema = new mongoose.Schema({
    alertNumber:{
        type:String,
        required:true
    },
    credentials:{
        type:Object,
        default:[]
    },
    totalAttempts:{
        type:Number,
        default:0

    },
    time:{
        type:Number,
        default:new Date,
    },
    alertInfor:{
        type:Object,
        default:[],

    },
})

const Alert = mongoose.models.alerts || mongoose.model('alerts',alertSchema);

export default Alert