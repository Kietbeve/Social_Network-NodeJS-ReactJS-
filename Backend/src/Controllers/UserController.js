const UserService=require("../Services/UserService")
async function getUsers(req,res) {
    const users=await UserService.all()
    return res.json(users)
}
module.exports={getUsers}