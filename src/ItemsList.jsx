import React from 'react';
import ListItem from './ListItem';

function ItemsList({ items, onRemoveItem }) {
    return (
        <div>
            <ul>
                {items.map((item, index) => (
                    <ListItem
                        key={item.id}
                        item={item}
                        index={index}
                        onRemove={onRemoveItem}
                        />
                    ))}
                </ul>
        </div>
    );
}


export default ItemsList;