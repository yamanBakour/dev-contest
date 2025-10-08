import { useFormContext } from 'react-hook-form'
import { cn } from '~/lib/utils'
import { BaseFormFieldProps } from '~/validations/form'
import { Label } from '../ui/Label'
import { Input } from '../ui/Input'

interface FormDatePickerProps extends BaseFormFieldProps {
  minDate?: string
  maxDate?: string
}

export function FormDatePicker({
  name,
  label,
  required = false,
  disabled = false,
  minDate,
  maxDate,
  className
}: FormDatePickerProps) {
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
        type="date"
        disabled={disabled}
        min={minDate}
        max={maxDate}
        {...register(name)}
        className={error ? 'border-red-500 focus-visible:ring-red-500' : ''}
      />
      {error && (
        <p className="text-sm text-red-600">{error.message as string}</p>
      )}
    </div>
  )
}