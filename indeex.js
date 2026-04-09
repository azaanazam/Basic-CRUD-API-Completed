const express = require("express")
const app = express ();
app.use(express.json());
let user = []

//post api
app.post("/add-user", (req,res) => {
    const {name, age} = req.body

    const newUser =  {
        id: Date.now(),
        name: name,
        age: age
    }

    user.push(newUser)

    res.json({
    message: "User added",
    data: newUser
})

})


//get api
app.get("/user/:id", (req,res) =>{
    const id = Number (req.params.id)

    const foundUser = user.find(u => u.id === id)

    if(!foundUser) {
        return res.json(
            {
                message:"user not found"
            }
        )
    }

    res.json({
        message: "user found",
        data: foundUser
    })
})


//put api
app.put("/update-user/:id", (req,res) =>{
    const id = Number(req.params.id)

    const {name, age} =  req.body

    const userIndex = user.findIndex(u => u.id === id)

    if(userIndex === -1){
        return res.json({
                message: "user not found"
            })
    }

    user[userIndex] = {
id,
name,
age
    }

    res.json({
        mrssage: "user update successfully",
        data:user[userIndex]
    })

    
})


app.listen(3000, () =>{
    console.log("server is running on port")
})


//sorry sir delete wali nahi ho rahi but woh bhi kal tak ho jaye gi inshalllah//