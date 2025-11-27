import React from 'react';

function InputField({inputText, setInputText}) {
    return (
        <input
            type="text"
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            placeholder="Введите заметку"
            style={{
                padding: '10px',
                fontSize: '16px',
                width: '100%',
                marginBottom: '10px',
                borderRadius: '4px',
                boxSizing: 'border-box'
            }}
        />
    )
}

export default InputField;