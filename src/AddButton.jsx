import React from 'react';

const buttonStyle = () => (
    {
        padding: '10px 20px',
        fontSize: '16px',
        backgroundColor: '#007bff',
        color: 'white',
        borderRadius: '5px',
        marginBottom: '20px',
        width: '100%'
    }
)



function AddButton({ areBothFieldsFilled, onAddItem }) {

    return (
        <button
            onClick={onAddItem}
            disabled={!areBothFieldsFilled}
            style={buttonStyle(areBothFieldsFilled)}
            title={areBothFieldsFilled ? "Добавить в список" : "Заполните оба поля"}
        >
            {areBothFieldsFilled ? "Добавить в список" : "Заполните оба поля"}
        </button>
    );
}

export default AddButton;