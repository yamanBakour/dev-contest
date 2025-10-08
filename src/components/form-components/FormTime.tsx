import { useFormContext } from 'react-hook-form'
import { cn } from '../../lib/utils'
import { BaseFormFieldProps } from '~/validations/form'
import { Label } from '../ui/Label'
import { Input } from '../ui/Input'

interface FormTimeInputProps extends BaseFormFieldProps {
  minTime?: string
  maxTime?: string
  interval?: number // minutes
}

export function FormTimeInput({
  name,
  label,
  required = false,
  disabled = false,
  minTime = '00:00',
  maxTime = '23:59',
  className
}: FormTimeInputProps) {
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
        type="time"
        disabled={disabled}
        min={minTime}
        max={maxTime}
        {...register(name)}
        className={error ? 'border-red-500 focus-visible:ring-red-500' : ''}
      />
      {error && (
        <p className="text-sm text-red-600">{error.message as string}</p>
      )}
    </div>
  )
}