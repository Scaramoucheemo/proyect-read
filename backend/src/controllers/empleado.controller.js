import { EmployeeModel } from '../models/empleado.model.js'
import message from '../utils/messages.js'

const { messageGeneral } = message

const empleadoCtrl = {}

empleadoCtrl.createEmployee = async (req, res) => {
    try {
        const data = req.body

        const resp = await EmployeeModel.create(data)
        messageGeneral(res, 201, true, resp, "Empleado Creado!!!")
    } catch (error) {
        messageGeneral(res, 500, false, "", error.message)
    }
}
empleadoCtrl.listById = async (req, res) => {
    try {
        const { id } = req.params;
        const resp = await EmployeeModel.findById(id);
        if (!resp) {
            return messageGeneral(res, 404, false, "", "Empleado no encontrado");
        }
        messageGeneral(res, 200, true, resp, "");
    } catch (error) {
        messageGeneral(res, 500, false, "", error.message);
    }
};
empleadoCtrl.deleteEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const resp = await EmployeeModel.findById(id);
        if (!resp) {
            return messageGeneral(res, 404, false, "", "Empleado no encontrado");
        }
        await resp.deleteOne();
        messageGeneral(res, 200, true, "", "Empleado eliminado!!!");
    } catch (error) {
        messageGeneral(res, 500, false, "", error.message);
    }
};
empleadoCtrl.updateEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const resp = await EmployeeModel.findById(id);
        if (!resp) {
            return messageGeneral(res, 404, false, "", "Empleado no encontrado");
        }
        await resp.updateOne(req.body);
        messageGeneral(res, 200, true, "", "Empleado actualizado!!!");
    } catch (error) {
        messageGeneral(res, 500, false, "", error.message);
    }
};
export default empleadoCtrl