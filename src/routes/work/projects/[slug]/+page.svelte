<script lang="ts">
  import Markdown from '$lib/components/Markdown/Markdown.svelte'
  import { project, } from '../../projects.remote.ts'

  let { params, }: PageProps = $props()
  let content = $derived(await project(params.slug,),)
</script>
<Markdown content={content} />
