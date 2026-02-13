<template>
    <div class="formulario-container">
        <h1 class="titulo">TOKEN</h1>

        <div class="form-group">
            <label>Usuario</label>
            <input type="text" v-model="usuario" />
        </div>

        <div class="form-group">
            <label>Password</label>
            <input type="password" v-model="password" />
        </div>

        <div class="form-group">
            <label>Rol</label>
            <input type="text" v-model="rol" />
        </div>

        <div class="form-group">
            <label>Token</label>
            <textarea v-model="token" readonly rows="4"></textarea>
        </div>

        <button class="btn-generar" @click="generarToken">Generar</button>
    </div>
</template>

<script>
export default {
    data() {
        return {
            usuario: '',
            password: '',
            rol: '',
            token: ''
        }
    },
    methods: {
        generarToken() {
            console.log('Generando token...');
        }
    }
}
</script>

<style scoped>
.formulario-container {
    max-width: 400px;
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

label {
    display: block;
    color: #0099cc;
    font-size: 18px;
    font-weight: 500;
    margin-bottom: 8px;
}

input,
textarea {
    width: 100%;
    padding: 12px 16px;
    font-size: 16px;
    border: 2px solid #333;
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