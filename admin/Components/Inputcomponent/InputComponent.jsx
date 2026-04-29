import React from 'react'

const InputComponent = ({ label, options, value, name, type, onChange, onSubmit, inputCss }) => {
    let inputAttribute = {
        type,
        name,
        id: name,
        value: value || '',
        checked: value,
        onChange: (e) => onChange(e),
        placeholder: label,
        className: ` border-[2px] border-slate-500 
        ${type == 'checkbox' ? '' : 'w-full'} p-2 rounded outline-none 
        ${inputCss || ''} `,
        onKeyDown: (e) => {
            if (e.key == 'Enter')
                onSubmit?.()
        }
    }
    
    return (
        <div className={` ${type == 'checkbox' ? ' flex gap-2 items-center ' : ""} my-3 `} >

            {options ? <select {...inputAttribute} >
                {options?.map((obj, index) => (
                    <option value={obj.value} key={index} > {obj.label} </option>
                ))}
            </select>
                : <input  {...inputAttribute} />
            }
            {type == 'checkbox' && <label htmlFor={name} className='text-nowrap   ' > {label} </label>}
        </div>
    )
}

export default InputComponent