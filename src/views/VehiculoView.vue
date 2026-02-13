<template>
    <div class="about">
        <div v-if="mensaje" class="mensaje-notificacion" :class="tipoMensaje">
            {{ mensaje }}
        </div>
        <GuardarVehiculo @guardar="crearVehiculo" />
        <ListaVehiculos :vehiculos="vehiculos" @actualizar="obtenerVehiculos" @eliminar="eliminarVehiculo" />
    </div>
</template>

<script>
import GuardarVehiculo from '@/components/GuardarVehiculo.vue'
import ListaVehiculos from '@/components/ListaVehiculos.vue'
import ConcesionariaCliente from '@/clients/Concesionaria.js'

export default {
    name: 'VehiculoView',
    components: {
        GuardarVehiculo,
        ListaVehiculos
    },
    data() {
        return {
            vehiculos: [],
            mensaje: '',
            tipoMensaje: 'exito'
        }
    },
    mounted() {
        this.obtenerVehiculos();
    },
    methods: {
        async obtenerVehiculos() {
            try {
                const vehiculos = await ConcesionariaCliente.consultarVehiculos();
                this.vehiculos = vehiculos;
                console.log('Vehículos obtenidos:', vehiculos);
            } catch (error) {
                console.error('Error al obtener los vehículos:', error);
            }
        },
        async eliminarVehiculo(id) {
            try {
                await ConcesionariaCliente.eliminarVehiculo(id);
                this.mostrarMensaje('Vehículo eliminado exitosamente', 'exito');
                await this.obtenerVehiculos();
            } catch (error) {
                console.error('Error al eliminar el vehículo:', error);
                this.mostrarMensaje('Error al eliminar el vehículo', 'error');
            }
        },
        async crearVehiculo(vehiculo) {
            try {
                await ConcesionariaCliente.crearVehiculo(vehiculo);
                this.mostrarMensaje('Vehículo creado exitosamente', 'exito');
                await this.obtenerVehiculos();
            } catch (error) {
                console.error('Error al crear el vehículo:', error);
                this.mostrarMensaje('Error al crear el vehículo', 'error');
            }
        },
        mostrarMensaje(texto, tipo) {
            this.mensaje = texto;
            this.tipoMensaje = tipo;
            setTimeout(() => {
                this.mensaje = '';
            }, 3000);
        }
    }
}
</script>

<style scoped>
.mensaje-notificacion {
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 25px;
    border-radius: 5px;
    font-weight: bold;
    z-index: 1000;
    animation: slideIn 0.3s ease-out;
}

.exito {
    background-color: #4CAF50;
    color: white;
}

.error {
    background-color: #f44336;
    color: white;
}

@keyframes slideIn {
    from {
        transform: translateX(400px);
        opacity: 0;
    }

    to {
        transform: translateX(0);
        opacity: 1;
    }
}
</style>
