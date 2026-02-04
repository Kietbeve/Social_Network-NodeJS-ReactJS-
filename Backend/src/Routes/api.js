//khai bao goi
const express=require("express")
const Route=express.Router()
//khai bao controller
const HomeController=require("../Controllers/HomeController")
const UserController=require("../Controllers/UserController")
//dang ki api
Route.get("/hello",HomeController.hello)//HomeController.hello()) sai
Route.get("/users",UserController.getUsers)//HomeController.hello()) sai
module.exports=Route