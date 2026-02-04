function hello(req,res){
    return  res.json({message:"hello+controller-autorestart"})
}
//export ham
module.exports = {
  hello
};