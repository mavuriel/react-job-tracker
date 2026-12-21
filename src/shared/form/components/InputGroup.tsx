import type { PropsWithChildren } from 'react'

const Input = (props) => {
  return (
    <input
      className="input"
      {...props}
    />
  )
}

const Select = ({ type, children, ...props }) => {
  return (
    <select
      className="select"
      {...props}
    >
      {children}
    </select>
  )
}

const Textarea = ({ type, ...props }) => {
  return (
    <textarea
      className="textarea"
      {...props}
    ></textarea>
  )
}

const inputTypes: Record<string, any> = {
  input: Input,
  select: Select,
  textarea: Textarea,
}

type InputGroupProps = PropsWithChildren<{
  id: string
  label: string
  as?: 'input' | 'select' | 'textarea'
  placeholder?: string
  type?: string
}>

export const InputGroup = ({
  id,
  label,
  as = 'input',
  type = 'text',
  children = null,
  ...inputProps
}: InputGroupProps) => {
  const Input = inputTypes[as]

  return (
    <div className="fieldset">
      <label
        className="label"
        htmlFor={id}
      >
        {label}
      </label>
      <Input
        id={id}
        name={id}
        type={type}
        {...inputProps}
      >
        {children}
      </Input>
    </div>
  )
}
