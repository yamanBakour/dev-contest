import { useFormContext } from 'react-hook-form'
import { cn } from '../../lib/utils'
import { BaseFormFieldProps } from '~/validations/form'

interface FormCheckboxProps extends BaseFormFieldProps {
  description?: string
}

export function FormCheckbox({
  name,
  label,
  description,
  required = false,
  disabled = false,
  className
}: FormCheckboxProps) {
  const {
    register,
    formState: { errors }
  } = useFormContext()

  const error = errors[name]

  return (
    <div className={cn('space-y-2', className)}>
      <label className="flex items-start space-x-2 cursor-pointer">
        <input
          type="checkbox"
          disabled={disabled}
          {...register(name)}
          className="h-4 w-4 mt-1 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-700">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </span>
          {description && (
            <p className="text-sm text-gray-500 mt-1">{description}</p>
          )}
        </div>
      </label>
      {error && (
        <p className="text-sm text-red-600">{error.message as string}</p>
      )}
    </div>
  )
}