import React from 'react'

const listItemStyles = {
    padding: '10px',
    margin: '5px 0',
    backgroundColor: '#275583',
    borderRadius: '4px',
    display: 'flex',
    justifyContent: 'space-between'
}

const removeButtonStyles = {
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '3px',
    padding: '5px 10px',
    cursor: 'pointer',
    fontSize: '12px'
}

function ListItem({ item, index, onRemove }) {
    return (
        <li style={listItemStyles}>
            <div>
                {item.firstField}
                <p></p>{item.formattedPhone}
            </div>
            <button
                onClick={() => onRemove(index)}
                style={removeButtonStyles}
                title="Удалить этот контакт"
            >
                Удалить
            </button>
        </li>
    );
}


export default ListItem;