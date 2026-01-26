<script>
  function throwTestError() {
    console.error('>>> Throwing test error')
    throw new Error('Sentry Example Frontend Error 1')
  }
</script>

<button type="button" onclick={throwTestError}>Throw error</button>
