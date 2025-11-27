import React from 'react';

function SecondInputField({ secondInputText, setSecondInputText, onAddItem, placeholder }) {

    const formatPhoneNumber = (value) => {
        const digits = value.replace(/\D/g, '').slice(0, 11);

        const normalizedDigits = digits.replace(/^8/, '7');

        const parts = [];

        if (normalizedDigits.length > 0) parts.push('+7');
        if (normalizedDigits.length > 1) parts.push(' (' + normalizedDigits.slice(1, 4));
        if (normalizedDigits.length > 4) parts[parts.length - 1] += ')';
        if (normalizedDigits.length >= 5) parts.push(' ' + normalizedDigits.slice(4, 7));
        if (normalizedDigits.length >= 8) parts.push('-' + normalizedDigits.slice(7, 9));
        if (normalizedDigits.length >= 10) parts.push('-' + normalizedDigits.slice(9, 11));

        return parts.join('');
    };

    // Обработчик изменения значения
    const handleChange = (e) => {
        const inputValue = e.target.value;
        const formattedValue = formatPhoneNumber(inputValue);
        setSecondInputText(formattedValue);
    };


    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            onAddItem();
        }
    }

    return (
        <input
            type="tel"
            value={secondInputText}
            onChange={handleChange}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            style={{
                padding: '10px',
                fontSize: '16px',
                width: '100%',
                marginBottom: '10px',
                borderRadius: '4px',
                boxSizing: 'border-box'
            }}
        />
    );
}

export default SecondInputField;