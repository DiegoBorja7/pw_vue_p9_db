import axios from "axios";

const API_URL = "/api/v1/concesionario/vehiculos";

const consultarVehiculos = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

const eliminarVehiculo = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

const crearVehiculo = async (vehiculo) => {
  try {
    const response = await axios.post(API_URL, vehiculo);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export default {
  consultarVehiculos,
  eliminarVehiculo,
  crearVehiculo,
};
