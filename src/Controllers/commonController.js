const { client } = require("../../index")
const AJV = require('ajv')
const userSchema = require("../Schema/userSchema")
const db1 = require("../../db")

const db = client.db("sample")
const coll = db.collection("users")
const ajv = new AJV()
const validate = ajv.compile(userSchema)
const { ObjectId} = require("mongodb")
class CommonController{

    async getData(req, res){
        const [hlo] = await db1.execute('select * from test');
        console.log("hlo", hlo)
        const data = {}
        res.status(200).json(data)
    }

    async postData(req, res){
        const data = req.body
        console.log(data)
        const valid = validate(data)
        console.log(valid, validate.errors)
        await coll.insertOne(data)
        res.status(200).json({message:"Inserted Successfully"})
    }
    async updateData(req, res){
        try{
        const data = req.body
        const {id} = req.params
        console.log(id, data)
        const valid = validate(data)
        console.log(valid)
        if (!valid) {
      return res.status(400).json({ errors: validate.errors });
    }
        await coll.findOneAndUpdate({_id:new ObjectId(id)},{
            $set:data
        })
        res.status(200).json({message:"updated Successfully"})
    }
    catch(e){
        res.send(500).json({
            data:e.message
        })
    }
    }

}

module.exports = new CommonController()