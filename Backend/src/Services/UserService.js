const UserModel=require("../Models/UserModel")
async function all() {
    const users= await UserModel.all()
    return users
}
module.exports={all}