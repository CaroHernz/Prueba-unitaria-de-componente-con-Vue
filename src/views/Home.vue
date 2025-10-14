<script setup>
import Navbar from '../components/Navbar.vue'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'

</script>

<template>
  <Navbar />
  <Header titulo="Proyecto de Pruebas Unitarias en Vue" color="rgb(41,128,185)" />

  <main class="contenedor shadow mx-5">
    <div class="mt-5 p-5">
      <div class="text-start p-0">
        <h2>¿Qué son las Pruebas Unitarias?</h2>
        <p class="lead">
          Las <strong>pruebas unitarias</strong> son como los "exámenes" que le hacemos a cada parte pequeña
          de nuestro código para asegurarnos de que funcionan correctamente por sí mismas.
        </p>
        <hr>
        <h4>¿Por qué son importantes las Pruebas Unitarias?</h4>

        <div class="grid mt-4">
          <div class="row">
            <div class="col-lg-4 col-md-6 mb-3">
              <div>
                <h6 class="mb-1"><span class="badge me-3 fs-6 rounded-circle">1</span> Calidad del Código</h6>
                <p class="small mb-0 ms-5">Detectan errores inmediatamente, antes de que lleguen a producción.</p>
              </div>
            </div>
            <div class="col-lg-4 col-md-6 mb-3">
              <div>
                <h6 class="mb-1"><span class="badge me-3 fs-6 rounded-circle">2</span> Documentación Viva</h6>
                <p class="small mb-0 ms-5">Muestran cómo debe usarse el código y qué comportamiento se espera.</p>
              </div>
            </div>
            <div class="col-lg-4 col-md-6 mb-3">
              <div>
                <h6 class="mb-1"><span class="badge me-3 fs-6 rounded-circle">3</span> Prevención de Errores</h6>
                <p class="small mb-0 ms-5">Evitan que cambios futuros rompan funcionalidades existentes.</p>
              </div>
            </div>
            <div class="col-lg-4 col-md-6 mb-3">
              <div>
                <h6 class="mb-1"><span class="badge me-3 fs-6 rounded-circle">4</span> Confianza al Cambiar</h6>
                <p class="small mb-0 ms-5">Permiten refactorizar código con la seguridad de no romper nada.</p>
              </div>
            </div>
            <div class="col-lg-4 col-md-6 mb-3">
              <div>
                <h6 class="mb-1"><span class="badge me-3 fs-6 rounded-circle">5</span> Diseño Mejorado</h6>
                <p class="small mb-0 ms-5">Fomentan escribir código más modular y mantenible.</p>
              </div>
            </div>
            <div class="col-lg-4 col-md-6 mb-3">
              <div>
                <h6 class="mb-1"><span class="badge me-3 fs-6 rounded-circle">6</span> Ahorro de Tiempo</h6>
                <p class="small mb-0 ms-5">Atrapan bugs temprano, cuando son más baratos de arreglar.</p>
              </div>
            </div>
          </div>
        </div>

        <hr>
        <h4>¿Qué hace este proyecto?</h4>
        <p>Este es un proyecto demostrativo que implementa <strong>pruebas unitarias</strong> en Vue 3
          utilizando Vitest y Vue Test Utils. El objetivo es garantizar el correcto funcionamiento
          de los componentes mediante pruebas automatizadas.</p>
      </div>
      <hr>
      <h4>Sobre el componente</h4>
      <p>Se ha creado un componente <code>Header</code> que recibe dos propiedades:
      </p>
      <ul>
        <li><strong>titulo</strong>: Texto del título (requerido)</li>
        <li><strong>color</strong>: Color de fondo (opcional, valor por defecto: rgb(44, 62, 80))</li>
      </ul>
      <hr>
      <h4>Pruebas implementadas</h4>
      <div class="tests-list mt-3">
        <div class="test-item mb-2">
          <span class="badge bg-success me-2">✓</span>
          <strong>Prueba 1:</strong> Verificar que el título se recibe y muestra correctamente
        </div>
        <div class="test-item mb-2">
          <span class="badge bg-success me-2">✓</span>
          <strong>Prueba 2:</strong> Verificar que título y color se aplican como props
        </div>
        <div class="test-item">
          <span class="badge bg-success me-2">✓</span>
          <strong>Prueba 3:</strong> Verificar valores por defecto cuando no se pasan props
        </div>
      </div>
      <hr>
      <h4>Tecnologías utilizadas</h4>
      <div class="tech-badges text-center mt-3">
        <span class="badge bg-primary me-2">Vue 3</span>
        <span class="badge bg-primary me-2">Vite</span>
        <span class="badge bg-danger me-2">Vitest</span>
        <span class="badge bg-danger me-2">Vue Test Utils</span>
        <span class="badge bg-warning me-2">Bootstrap</span>
        <span class="badge bg-secondary me-2">JSDOM</span>
      </div>
    </div>
  </main>


  <Footer />
</template>

<style scoped>
.contenedor {
  border-radius: 30px;
}
h2,h4 {
  color: rgb(41, 128, 185)
}

hr {
  color: rgb(41, 128, 185);
  margin: 1.5rem 0;
}

.badge {
  background-color: lightsalmon;
}

.tech-badges {
  margin-top: 0.5rem;
}
</style>