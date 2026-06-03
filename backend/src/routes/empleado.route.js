import { Router } from 'express'
import empleadoCtrl from '../controllers/empleado.controller.js'
const route = Router()


route.post('/', empleadoCtrl.createEmployee)
route.get('/listid/:id', empleadoCtrl.listById)
route.delete('/delete/:id', empleadoCtrl.deleteEmployee)
route.put('/update/:id', empleadoCtrl.updateEmployee)


export default route;