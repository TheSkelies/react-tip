import React, {useState} from "react";
import AddButton from "./AddButton.jsx";
import ItemsList from "./ItemsList.jsx";
import InputField from "./InputField.jsx";
import SecondInputField from "./SecondInputField.jsx";


function TextInputWithList() {
    const [text, setText] = useState("");
    const [secText, secSetText] = useState("");
    const [items, setItems] = useState([]);


    const getPhoneNumber = () => {
        return secText.replace(/\D/g, '').replace(/^8/, '7');
    };

    const areBothFieldsFilled = () => {
        const phone = getPhoneNumber();
        return text.trim() !== '' && phone.length === 11;
    };


    const addItem = () => {
        if (areBothFieldsFilled()) {

            const phone = getPhoneNumber();
            const formattedPhone = secText;


            // Создаем объект с двумя полями
            const newItem = {
                id: Date.now(), // уникальный ID на основе времени
                firstField: text.trim(),
                secondField: phone,
                formattedPhone: formattedPhone
            };

            setItems([...items, newItem]);

            // Очищаем оба поля после добавления
            setText('');
            secSetText('');
        }
    };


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
                placeholder="Введите имя контакта"
            />


            <SecondInputField
                secondInputText={secText}
                setSecondInputText={secSetText}
                onAddItem={addItem}
                placeholder="Введите номер контакта"
            />


            <AddButton
                areBothFieldsFilled={areBothFieldsFilled()}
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