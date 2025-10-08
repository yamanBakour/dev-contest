import { useFormContext } from 'react-hook-form'
import { Input } from '~/components/ui/Input'
import { Label } from '~/components/ui/Label'
import { cn } from '~/lib/utils'
import { BaseFormFieldProps } from '~/validations/form'

interface FormInputProps extends BaseFormFieldProps {
  type?: 'text' | 'number' | 'url'
  min?: number
  max?: number
}

export function FormInput({
  name,
  label,
  placeholder,
  required = false,
  disabled = false,
  type = 'text',
  min,
  max,
  className
}: FormInputProps) {
  const {
    register,
    formState: { errors }
  } = useFormContext()

  const error = errors[name]

  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <Label htmlFor={name}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </Label>
      )}
      <Input
        id={name}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        min={min}
        max={max}
        {...register(name)}
        className={error ? 'border-red-500 focus-visible:ring-red-500' : ''}
      />
      {error && (
        <p className="text-sm text-red-600">{error.message as string}</p>
      )}
    </div>
  )
}