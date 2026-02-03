<script lang="ts">
  import Button from '$lib/components/Button/Button.svelte'
  import Card from '$lib/components/Card/Card.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import TextField from '$lib/components/TextField/TextField.svelte'
  import { bindableValue } from '$lib/utils/remoteForms'
  import Checkmark from '~icons/iconoir/check-circle'
  import Linkedin from '~icons/iconoir/linkedin'
  import Send from '~icons/iconoir/send-diagonal'
  import { sendMessage as _sendMessage } from './contact.remote.ts'

  // FIXME: This workaround is necessary until this issue is fixed:
  // https://github.com/sveltejs/kit/issues/14802
  const id = $props.id()
  let sendMessage = _sendMessage.for(id)
</script>

<Text type="largeTitle" class="pb-4">Want to reach out?</Text>

<div class="flex flex-col sm:flex-row justify-around gap-10 sm:gap-8 pb-4">
  <Card class="basis-full p-4">
    <Text type="body">
      Got something on your mind or just want to say hi? Drop me a message.
    </Text>

    <form {...sendMessage} class="relative">
      <div
        class={[
          'pt-4 flex flex-col gap-1 transition-opacity!',
          sendMessage.result?.success ? 'opacity-0' : '',
        ]}
      >
        <TextField
          name="name"
          label="Name"
          {...bindableValue(sendMessage.fields.name)}
          error={(sendMessage.fields.name.issues()?.length ?? 0) > 0 ?
            'Please enter your name'
          : undefined}
        ></TextField>
        <TextField
          name="email"
          label="Email"
          type="email"
          {...bindableValue(sendMessage.fields.email)}
          error={(sendMessage.fields.email.issues()?.length ?? 0) > 0 ?
            'Provide a valid email'
          : undefined}
        ></TextField>
        <TextField
          name="message"
          label="Message"
          multi
          rows={5}
          {...bindableValue(sendMessage.fields.message)}
          error={(sendMessage.fields.message.issues()?.length ?? 0) > 0 ?
            'Please enter a message'
          : undefined}
        ></TextField>
        <Button
          type="submit"
          variant="primary"
          class="self-end-safe"
          LeftIcon={Send}
          loading={!!sendMessage.pending}>Send</Button
        >
      </div>
      <div
        class={[
          'transition-opacity! delay-75 absolute inset-0 flex items-center justify-center gap-1 pointer-events-none',
          sendMessage.result?.success ? '' : 'opacity-0',
        ]}
      >
        <Checkmark class="size-6 text-green" />
        <Text type="callout" color="success">Message sent successfully</Text>
      </div>
    </form>
  </Card>
  <div class="basis-full flex flex-col">
    <Text type="title1">Elsewhere</Text>
    <Text type="body">
      The best way to reach me is probably through <Button
        variant="tertiary"
        display="inline"
        href="https://www.linkedin.com/in/afonsograca/"
        external
        openInNewTab
        LeftIcon={Linkedin}
      >
        LinkedIn
      </Button>.
    </Text>
  </div>
</div>
