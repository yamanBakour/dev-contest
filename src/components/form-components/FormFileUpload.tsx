import { useFormContext } from 'react-hook-form'
import { useRef } from 'react'
import { cn } from '../../lib/utils'
import { Upload, X } from 'lucide-react'
import { BaseFormFieldProps } from '~/validations/form'
import { Label } from '../ui/Label'
import { Button } from '../ui/Button'

interface FormFileUploadProps extends BaseFormFieldProps {
  accept?: string
  multiple?: boolean
  maxFiles?: number
  maxSize?: number // in MB
  onFilesChange?: (files: FileList | null) => void
}

export function FormFileUpload({
  name,
  label,
  required = false,
  disabled = false,
  accept = '*/*',
  multiple = false,
  maxFiles = 5,
  maxSize = 10, // 10MB default
  className,
  onFilesChange
}: FormFileUploadProps) {
  const {
    register,
    formState: { errors },
    watch,
    setValue
  } = useFormContext()

  const fileInputRef = useRef<HTMLInputElement>(null)
  const files = watch(name) as FileList | null

  const error = errors[name]

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files
    if (onFilesChange) {
      onFilesChange(selectedFiles)
    }
  }

  const removeFile = (index: number) => {
    if (!files) return

    const dt = new DataTransfer()
    for (let i = 0; i < files.length; i++) {
      if (i !== index) {
        dt.items.add(files[i])
      }
    }
    setValue(name, dt.files)
  }

  const getFileSize = (size: number) => {
    if (size < 1024 * 1024) {
      return `${(size / 1024).toFixed(1)} KB`
    }
    return `${(size / (1024 * 1024)).toFixed(1)} MB`
  }

  return (
    <div className={cn('space-y-3', className)}>
      {label && (
        <Label>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </Label>
      )}

      <input
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        {...register(name)}
        onChange={handleFileChange}
        ref={fileInputRef}
        className="hidden"
      />

      <Button
        type="button"
        variant="outline"
        disabled={disabled}
        onClick={() => fileInputRef.current?.click()}
        className="w-full"
      >
        <Upload className="h-4 w-4 mr-2" />
        Choose Files
      </Button>

      {files && files.length > 0 && (
        <div className="space-y-2">
          {Array.from(files).map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 border rounded-lg bg-gray-50"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-700 truncate">
                  {file.name}
                </p>
                <p className="text-sm text-gray-500">
                  {getFileSize(file.size)}
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeFile(index)}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <p className="text-sm text-gray-500">
        Maximum file size: {maxSize}MB
        {multiple && ` • Maximum files: ${maxFiles}`}
      </p>

      {error && (
        <p className="text-sm text-red-600">{error.message as string}</p>
      )}
    </div>
  )
}