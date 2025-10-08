import { useFormContext } from 'react-hook-form'
import { cn } from '../../lib/utils'
import { BaseFormFieldProps } from '~/validations/form'
import { Label } from '@radix-ui/react-label'

interface SelectOption {
  value: string
  label: string
}

interface FormSelectProps extends BaseFormFieldProps {
  options: SelectOption[]
  defaultOption?: string
}

export function FormSelect({
  name,
  label,
  placeholder = 'Select an option',
  required = false,
  disabled = false,
  options,
  defaultOption,
  className
}: FormSelectProps) {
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
      <select
        id={name}
        disabled={disabled}
        {...register(name)}
        className={cn(
          'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
          error ? 'border-red-500 focus-visible:ring-red-500' : ''
        )}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-sm text-red-600">{error.message as string}</p>
      )}
    </div>
  )
}