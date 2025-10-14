<template>
    <footer class="footer-bg rounded-pill shadow-sm my-3 mx-5">
        <div class="footer mt-5 rounded-pill px-5 py-3">
            <div class="row align-items-center">
                <div class="col-6 text-start p-0"><small>© 2025 Carolina Hernández Barra</small></div>
                <div class="col-6 sociales text-end p-0">
                    <a href="https://www.instagram.com/korolahernz/" class="me-2" target="_blank"><i
                        class="fab fa-instagram fa-lg"></i></a>
                    <a href="https://github.com/CaroHernz/" class="me-2" target="_blank"><i
                        class="fa-brands fa-github fa-lg"></i></a>
                    <a href="https://www.linkedin.com/in/carolinahernandezbarra/" class="me-2" target="_blank"><i
                        class="fab fa-linkedin-in fa-lg"></i></a>
                    <a href="https://portafolio-frontend-flax.vercel.app/" class="" target="_blank"><i
                        class="fa-solid fa-briefcase fa-lg"></i></a>
                </div>
            </div>
        </div>
    </footer>
</template>
<script>

</script>
<style scoped>
.footer-bg {
    background-color: gainsboro;
}

.col-6 {
    font-family: sans-serif;
    color: lightslategray;
}

.footer {
    padding: 0.5px;
}
.sociales a{
    background-color: none;
    padding: 5px;
    color: lightslategray;
}

.sociales a i {
    transition: all 0.3s ease-in;
}

.sociales i:hover {
    color: salmon;
    scale: 1.2;
}
</style>
