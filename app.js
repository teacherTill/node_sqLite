import express from 'express'
import sequelize from './config/db.js'
import User from './models/user.js'

const app = express()

const PORT = 3000
app.use(express.json())


app.post('/users', async(req, res)=> {
  try {
    const {name, email} = req.body
    const user = await User.create({name, email})
    res.status(201).json(user)
  } catch (error) {
    res.status(400).json({
      message: error.message
    })
  }
})
app.get('/users' async ()=>{
  
})



app.listen(PORT, async () => {
  try {
    await sequelize.authenticate()
    console.log('Database connected')
    await sequelize.sync()

    console.log('Server started on port ', PORT)
  } catch (error) {
    console.log(error)
  }
})
