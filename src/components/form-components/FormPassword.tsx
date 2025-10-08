import { useFormContext } from 'react-hook-form'
import { useState } from 'react'
import { cn } from '../../lib/utils'
import { Eye, EyeOff } from 'lucide-react'
import { BaseFormFieldProps } from '~/validations/form'
import { Label } from '../ui/Label'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'

export function FormPasswordInput({
  name,
  label,
  placeholder = 'Enter your password',
  required = false,
  disabled = false,
  className
}: BaseFormFieldProps) {
  const {
    register,
    formState: { errors }
  } = useFormContext()

  const [showPassword, setShowPassword] = useState(false)
  const error = errors[name]

  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <Label htmlFor={name}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </Label>
      )}
      <div className="relative">
        <Input
          id={name}
          type={showPassword ? 'text' : 'password'}
          placeholder={placeholder}
          disabled={disabled}
          {...register(name)}
          className={cn(
            'pr-10',
            error ? 'border-red-500 focus-visible:ring-red-500' : ''
          )}
        />
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
          onClick={() => setShowPassword(!showPassword)}
          disabled={disabled}
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )}
        </Button>
      </div>
      {error && (
        <p className="text-sm text-red-600">{error.message as string}</p>
      )}
    </div>
  )
}