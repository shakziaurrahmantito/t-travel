<template>
	<div class="not-found-container">
    <div class="content">
      <h1>404</h1>
      <p>Sorry, the page you are looking for cannot be found.</p>
    </div>
  </div>
</template>

<script>
export default {

  name: 'NotFound',

  data () {
    return {

    }
  }
}
</script>

<style lang="css" scoped>
.not-found-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f8f9fa;
  text-align: center;
  padding: 20px;
  box-sizing: border-box;
}

.content {
  max-width: 600px;
  padding: 30px;
  background: white;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  border-radius: 10px;
}

h1 {
  font-size: 96px;
  color: #343a40;
  margin-bottom: 20px;
  font-weight: 700;
  letter-spacing: -3px;
}

p {
  font-size: 20px;
  color: #6c757d;
  margin-bottom: 40px;
}


@media (max-width: 768px) {
  h1 {
    font-size: 72px;
  }
  p {
    font-size: 18px;
  }
}
</style>