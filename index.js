const jsonServer=require('json-server')

const ChefServer=jsonServer.create()

//for handling or enabling cors etc.. 
const middleware=jsonServer.defaults()

const route=jsonServer.router('data.json')

const PORT=process.env.PORT || 3000

ChefServer.use(middleware)
ChefServer.use(route)

ChefServer.listen(PORT,(()=>console.log(`your app is listening ${PORT}`)))