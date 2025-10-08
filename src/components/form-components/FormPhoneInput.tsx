import { useFormContext } from 'react-hook-form'
import { cn } from '../../lib/utils'
import { BaseFormFieldProps } from '~/validations/form'
import { Input } from '../ui/Input'
import { Label } from '../ui/Label'

interface FormPhoneInputProps extends BaseFormFieldProps {
  countryCode?: string
}

export function FormPhoneInput({
  name,
  label,
  placeholder = '+1 (555) 123-4567',
  required = false,
  disabled = false,
  countryCode = '+1',
  className
}: FormPhoneInputProps) {
  const {
    register,
    formState: { errors }
  } = useFormContext()

  const error = errors[name]

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length <= 3) return numbers
    if (numbers.length <= 6) return `(${numbers.slice(0, 3)}) ${numbers.slice(3)}`
    return `(${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`
  }

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value)
    e.target.value = formatted
  }

  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <Label htmlFor={name}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </Label>
      )}
      <div className="flex">
        <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
          {countryCode}
        </span>
        <Input
          id={name}
          type="tel"
          placeholder={placeholder}
          disabled={disabled}
          {...register(name)}
          onInput={handleInput}
          className={cn(
            'rounded-l-none flex-1',
            error ? 'border-red-500 focus-visible:ring-red-500' : ''
          )}
        />
      </div>
      {error && (
        <p className="text-sm text-red-600">{error.message as string}</p>
      )}
    </div>
  )
}