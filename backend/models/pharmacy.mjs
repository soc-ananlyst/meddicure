import mongoose from "mongoose";

const pharmacySchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    requiresPrescription:{
        type:Boolean,
        default:false
    },
    genericName:{
        type:String,
        required:[true,'Name field cannot be null'],
        trim:true,
        
    },
    description:{
        type:String,
        required:[true,'Description field cannot be null'],
        trim:true,
    },
    drugType:{
        type:String,
        required:[true,'Drug type field cannot be null'],
        trim:true,
    },
    dosage:{
        type:String,
        required:[true,'Dosage field cannot be null'],
        trim:true,
    },
    manufacturer:{
        type:String,
        required:[true,'Manufacturer field cannot be null'],
        trim:true,
    },
    expirationDate:{
        type:String,
        required:[true,'Expiration date field cannot be null'],
    },
    category:{
        type:String,required:[true , 'Category is required'],trim:true
    },
    price:{
        type:Number,
        required:[true, 'Price field cannot be empty'],
        default:0.00

    },
    instock:{
        type:Number,
        default:0,
    },
    barcode:{
        type:String,
        required:true,
        unique:true
    },
    sku:{
        type:String,
        required:true
    },
    available:{
        type:Boolean,
        default:true,
    },
    createdAt:{type:Number,default:new Date},
    updatedAt:{type:Number,default:new Date}
})

const pharmacy = mongoose.models.pharmacy || mongoose.model('pharmacy',pharmacySchema)

export default pharmacy