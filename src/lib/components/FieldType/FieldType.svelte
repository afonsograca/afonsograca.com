<script lang="ts">
  import Button from '$lib/components/Button/Button.svelte'
  import { type FieldTypeProps, FieldTypeState, style, } from '$lib/components/FieldType/FieldTypeTypes.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import { Typography, } from '$lib/styles/Typography'
  import { cx, } from '$lib/styles/cva'
  import type { InteractionMode, } from '$lib/utils/types'
  import Error from '~icons/iconoir/warning-circle'
  import ClearIcon from '~icons/iconoir/xmark-circle'

  interface Props extends FieldTypeProps {
    state: FieldTypeState
  }

  let {
    state,
    size = 'default',
    value = $bindable(),
    label,
    LeftIcon,
    labelAccessory = undefined,
    showErrors: showError = true,
    onClick = undefined,
    ondragenter = undefined,
    ondragleave = undefined,
    ondragover = undefined,
    ondrop = undefined,
    ...props
  }: Props = $props()

  const clearContents = () => {
    value = ''
    props.onClearButtonClick?.()
  }
  const background = (mode: InteractionMode, error?: string | boolean,): Props['background'] => {
    if (error) return 'error'
    if (mode === 'readonly') return 'readonly'
    if (mode === 'disabled') return 'disabled'
    return props.background || 'default'
  }
  const border = (mode: InteractionMode, error?: string | boolean,): Props['border'] => {
    if (error) return 'error'
    if (mode === 'disabled') return 'disabled'
    return props.border || 'default'
  }
</script>

<div class={cx('flex flex-col gap-1', props.class,)}>
  {#if     label}
    <div class="flex flex-row items-center justify-between gap-1">
      <label for={state.id} class={Typography({ type: 'label', color: 'primary', },)}>{label}</label>
      {@render       labelAccessory?.()}
    </div>
  {/if}
  <div
    role="presentation"
    class={cx([
      style({
        size,
        border: border(state.mode, props.error,),
        background: background(state.mode, props.error,),
        class: props.containerClass,
      },),
      LeftIcon ? 'pl-2' : '',
    ],)}
    onclick={onClick}
    {ondragenter}
    {ondragleave}
    {ondragover}
    {ondrop}
  >
    {#if       LeftIcon}
      <LeftIcon class="size-5 text-gray-scale-d1" />
    {/if}
    {#if       props.prefix}
      <Text type="body" color="secondary" inline>{props.prefix}</Text>
    {/if}
    {@render       props.children?.()}
    {#if       state.mode === 'interactive' && props.clearButton && value}
      <Button
        variant="tertiary"
        size="small"
        Icon={ClearIcon}
        onclick={clearContents}
        type="button"
        class="p-0 text-foreground-tertiary"
      ></Button>
    {/if}
  </div>
  {#if     props.helpText}
    <Text type="caption" color="tertiary">{props.helpText}</Text>
  {/if}
  {#if     showError}
    <div class="flex min-h-5 flex-row items-center gap-sm">
      {#if       props.error && typeof props.error === 'string'}
        <div class="flex grow flex-row items-center gap-1">
          <Error class="size-4 text-red" />
          <Text type="caption" class="text-red">{props.error}</Text>
        </div>
      {/if}
      {@render       props.bottomAccessory?.()}
    </div>
  {/if}
</div>
