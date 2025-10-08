import { useFormContext } from 'react-hook-form'
import { cn } from '../../lib/utils'
import { BaseFormFieldProps } from '~/validations/form'
import { Label } from '../ui/Label'
import { Input } from '../ui/Input'

export function FormEmailInput({
  name,
  label,
  placeholder = 'email@example.com',
  required = false,
  disabled = false,
  className
}: BaseFormFieldProps) {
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
        type="email"
        placeholder={placeholder}
        disabled={disabled}
        {...register(name)}
        className={error ? 'border-red-500 focus-visible:ring-red-500' : ''}
      />
      {error && (
        <p className="text-sm text-red-600">{error.message as string}</p>
      )}
    </div>
  )
}