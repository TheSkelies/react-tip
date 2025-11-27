import React, {useState} from "react";
import AddButton from "./AddButton.jsx";
import ItemsList from "./ItemsList.jsx";
import InputField from "./InputField.jsx";


function TextInputWithList() {
    const [text, setText] = useState("");
    const [items, setItems] = useState([]);


    const addItem = () => {
        if (text.trim() !== "") {
            setItems([...items, text]);
            setText("");
        }
    }


    const removeItem = (indexRemove) => {
        setItems(items.filter((_, index) => index !== indexRemove));
    }


    return (
        <div>
            <h2>Добавление заметки</h2>

            <InputField
                inputText={text}
                setInputText={setText}
                onAddItem={addItem}
            />

            <AddButton
                inputText={Text}
                onAddItem={addItem}
            />

            <ItemsList
                items={items}
                onRemoveItem={removeItem}
            />
        </div>
    )

}


export default TextInputWithList;