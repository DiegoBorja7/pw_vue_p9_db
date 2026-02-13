<template>
    <div class="tabla-container">
        <table class="tabla-vehiculos">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Marca</th>
                    <th>Chasis</th>
                    <th>Fecha matricula</th>
                    <th>Acción</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="vehiculo in vehiculos" :key="vehiculo.id">
                    <td>{{ vehiculo.id }}</td>
                    <td>{{ vehiculo.marca }}</td>
                    <td>{{ vehiculo.chasis }}</td>
                    <td>{{ vehiculo.fechaMatriculacion }}</td>
                    <td>
                        <button class="btn-borrar" @click="borrarVehiculo(vehiculo.id)">
                            Borrar
                        </button>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script>
export default {
    props: {
        vehiculos: {
            type: Array,
            default: () => []
        }
    },
    methods: {
        borrarVehiculo(id) {
            this.$emit('eliminar', id);
        }
    }
}
</script>

<style scoped>
.tabla-container {
    max-width: 800px;
    margin: 30px auto;
    padding: 20px;
}

.tabla-vehiculos {
    width: 100%;
    border-collapse: collapse;
    background-color: white;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.tabla-vehiculos thead {
    background-color: #d4e8f7;
}

.tabla-vehiculos th {
    padding: 12px 15px;
    text-align: left;
    font-weight: 600;
    color: #2a5885;
    border: 1px solid #b8d4ea;
    font-size: 14px;
}

.tabla-vehiculos td {
    padding: 12px 15px;
    border: 1px solid #ddd;
    color: #333;
    font-size: 14px;
}

.tabla-vehiculos tbody tr:hover {
    background-color: #f8f9fa;
}

.btn-borrar {
    padding: 6px 20px;
    background-color: #e74c3c;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 600;
    font-size: 13px;
    transition: background-color 0.3s;
}

.btn-borrar:hover {
    background-color: #c0392b;
}

.btn-borrar:active {
    transform: scale(0.98);
}
</style>
