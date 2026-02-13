<template>
    <div class="formulario-container">
        <h1 class="titulo">VEHICULO</h1>

        <div class="form-group">
            <label>Token</label>
            <textarea v-model="token" readonly rows="4"></textarea>
        </div>

        <div class="form-group">
            <label>Marca</label>
            <input type="text" v-model="marca" />
        </div>

        <div class="form-group">
            <label>Modelo</label>
            <input type="text" v-model="modelo" />
        </div>

        <div class="form-group">
            <label>Chasis</label>
            <input type="text" v-model="chasis" />
        </div>

        <div class="form-row">
            <div class="form-group half">
                <label>Fecha de matricula</label>
                <input type="date" v-model="fechaMatriculacion" />
            </div>

            <div class="form-group half">
                <label>Fecha de fabricación</label>
                <input type="date" v-model="fechaFabricacion" />
            </div>
        </div>

        <button class="btn-generar" @click="guardarVehiculo">Guardar</button>
    </div>
</template>

<script>
export default {
    data() {
        return {
            token: '',
            marca: '',
            modelo: '',
            chasis: '',
            fechaMatriculacion: '',
            fechaFabricacion: ''
        }
    },
    methods: {
        guardarVehiculo() {
            const vehiculo = {
                marca: this.marca,
                chasis: this.chasis,
                fechaMatriculacion: this.fechaMatriculacion,
                fechaFabricacion: this.fechaFabricacion
            };

            this.$emit('guardar', vehiculo);
            this.limpiarFormulario();
        },
        limpiarFormulario() {
            this.marca = '';
            this.modelo = '';
            this.chasis = '';
            this.fechaMatriculacion = '';
            this.fechaFabricacion = '';
        }
    }
}
</script>

<style scoped>
.formulario-container {
    max-width: 450px;
    margin: 50px auto;
    padding: 20px;
}

.titulo {
    color: #0099cc;
    text-align: center;
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 30px;
}

.form-group {
    margin-bottom: 20px;
}

.form-row {
    display: flex;
    gap: 15px;
    margin-bottom: 20px;
}

.form-group.half {
    flex: 1;
    margin-bottom: 0;
}

label {
    display: block;
    color: #0099cc;
    font-size: 16px;
    font-weight: 500;
    margin-bottom: 8px;
}

input,
textarea {
    width: 100%;
    padding: 12px 16px;
    font-size: 16px;
    border: 2px solid #2a5885;
    border-radius: 8px;
    box-sizing: border-box;
    font-family: inherit;
}

input:focus,
textarea:focus {
    outline: none;
    border-color: #0099cc;
}

textarea {
    resize: vertical;
    min-height: 100px;
}

input[type="date"] {
    cursor: pointer;
}

.btn-generar {
    width: 60%;
    display: block;
    margin: 30px auto 0;
    padding: 14px 32px;
    font-size: 20px;
    font-weight: bold;
    color: white;
    background-color: #00b8e6;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s;
}

.btn-generar:hover {
    background-color: #0099cc;
}

.btn-generar:active {
    transform: scale(0.98);
}
</style>