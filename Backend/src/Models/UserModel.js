const db=require("../Configs/mysql")
async function all() {
    const [rows]=await db.query("select * from users")
    return rows
}
module.exports={all}