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


function AddButton({onAddItem}) {

    return (
        <button
        onClick={onAddItem}
        style={buttonStyle()}>
            Добавить
        </button>
    )

}

export default AddButton;