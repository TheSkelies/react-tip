import React from 'react';





function InputField({inputText, setInputText, onAddItem}) {

    const isEnterPress = (e, onAddItem) => {
        if (e.key === 'Enter') {
            onAddItem();
        }
    }


    return (
        <input
            type="text"
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyPress={(e) => isEnterPress(e, onAddItem)}
            placeholder="Введите имя"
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