import { useFormContext } from 'react-hook-form'
import { Textarea } from '~/components/ui/Textarea'
import { cn } from '../../lib/utils'
import { BaseFormFieldProps } from '~/validations/form'
import { Label } from '../ui/Label'

interface FormTextareaProps extends BaseFormFieldProps {
  rows?: number
  maxLength?: number
}

export function FormTextarea({
  name,
  label,
  placeholder,
  required = false,
  disabled = false,
  rows = 4,
  maxLength,
  className
}: FormTextareaProps) {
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
      <Textarea
        id={name}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        maxLength={maxLength}
        {...register(name)}
        className={error ? 'border-red-500 focus-visible:ring-red-500' : ''}
      />
      {error && (
        <p className="text-sm text-red-600">{error.message as string}</p>
      )}
    </div>
  )
}