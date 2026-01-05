<script module lang="ts">
  const style = cva({
    variants: {
      mode: {
        interactive: null,
        readonly: null,
        disabled: 'cursor-auto',
      },
    },
    compoundVariants: [
      {
        mode: ['readonly', 'interactive',],
        class: 'cursor-text',
      },
    ],
  },)
</script>

<script lang="ts">
  import FieldType from '$lib/components/FieldType/FieldType.svelte'
  import { type FieldTypeProps, FieldTypeState, } from '$lib/components/FieldType/FieldTypeTypes.svelte'
  import Text from '$lib/components/Text/Text.svelte'
  import { cva, } from '$lib/styles/cva'
  import type { HTMLAttributes, HTMLInputAttributes, HTMLTextareaAttributes, } from 'svelte/elements'

  type HTMLInputProps =
    & {
      rows?: never,
      multi?: false,
    }
    & Omit<
      HTMLInputAttributes,
      | 'disabled'
      | 'readonly'
      | 'onChange'
      | 'value'
      | 'maxlength'
      | 'minlength'
      | 'size'
      | keyof HTMLAttributes<HTMLDivElement>
    >
  type HTMLTextareaProps =
    & {
      rows?: number,
      multi?: true,
    }
    & Omit<
      HTMLTextareaAttributes,
      | 'disabled'
      | 'readonly'
      | 'onChange'
      | 'value'
      | 'rows'
      | 'maxlength'
      | 'minlength'
      | keyof HTMLAttributes<HTMLDivElement>
    >

  type HTMLElementProps = HTMLInputProps | HTMLTextareaProps

  type Props =
    & FieldTypeProps
    & HTMLElementProps
    & {
      showCharacterCount?: boolean,
      minLength?: number,
      maxLength?: number,
    }

  let {
    id = $bindable(),
    mode = $bindable(),
    value = $bindable(),
    multi = false,
    rows,
    showCharacterCount = false,
    maxLength = $bindable(),
    minLength = $bindable(),
    containerClass = undefined,
    ...props
  }: Props = $props()
  let textField: HTMLInputElement | HTMLTextAreaElement | undefined = $state()
  const fieldState = new FieldTypeState(mode, id,)
  const commonFieldProps = {
    id: fieldState.id,
    'aria-invalid': !!props.error,
    maxlength: maxLength,
    minlength: minLength,
    readonly: mode === 'readonly',
    disabled: mode === 'disabled',
    oninput: (event: Event,) => {
      props.onChange?.(event,)
    },
    class: 'border-none focus:outline-hidden bg-transparent appearance-none grow',
  }

  export const focus = () => {
    textField?.focus()
  }
</script>

<FieldType
  state={fieldState}
  containerClass={style({ mode: fieldState.mode, class: containerClass, },)}
  onClick={focus}
  bind:value
  {...props}
>
  {#if     multi}
    {@const     textareaProps = props as HTMLTextareaProps}
    <div
      class="grid grow after:invisible after:col-span-full after:row-span-full after:whitespace-pre-wrap after:content-[attr(data-value)_'_']"
      data-value={value}
    >
      <textarea
        {...textareaProps}
        {...commonFieldProps}
        rows={rows ?? 1}
        class={['col-span-full row-span-full resize-none overflow-hidden', commonFieldProps.class,]}
        bind:value
        bind:this={textField}
      ></textarea>
    </div>
  {:else}
    {@const     inputProps = { ...props, } as HTMLInputProps}
    <input {...inputProps} {...commonFieldProps} bind:value bind:this={textField} />
  {/if}
  {#if     showCharacterCount}
    <Text type="body" color="tertiary" inline>{
      `${(value?.length ?? 0).toString()}${maxLength ? `/${maxLength.toString()}` : ''}`
    }</Text>
  {/if}
</FieldType>
