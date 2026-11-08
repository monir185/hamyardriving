import { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import "../assets/scss/components/CustomSelect.scss";

export default function CustomSelect({
    value,
    onChange,
    options = [],
    placeholder = "انتخاب کنید",
    disabled = false,
}) {

    const [open, setOpen] = useState(false);

    const wrapperRef = useRef(null);

    useEffect(() => {

        const handleClickOutside = (event) => {

            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(event.target)
            ) {
                setOpen(false);
            }

        };

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => {

            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );

        };

    }, []);

    const selectedOption =
        options.find(
            option => option.value === value
        );

    const handleSelect = (option) => {

        onChange?.(option.value);

        setOpen(false);

    };

    return (

        <div
            className={`custom-select ${open ? "open" : ""} ${disabled ? "disabled" : ""}`}
            ref={wrapperRef}
        >

            <button
                type="button"
                className="custom-select-trigger"
                disabled={disabled}
                onClick={() => setOpen(prev => !prev)}
            >

                <span>
                    {
                        selectedOption?.label ||
                        placeholder
                    }
                </span>

                <FiChevronDown
                    className="custom-select-arrow"
                />

            </button>


            {open && !disabled && (

                <div className="custom-select-menu">

                    {options.map(option => (

                        <button
                            type="button"
                            key={option.value}
                            className={`
                                custom-select-option
                                ${
                                    option.value === value
                                        ? "selected"
                                        : ""
                                }
                            `}
                            onClick={() =>
                                handleSelect(option)
                            }
                        >

                            {option.label}

                        </button>

                    ))}

                </div>

            )}

        </div>

    );

}