import React, {useState} from "react";
import { useNavigate } from "react-router-dom";

interface SearchBarProps {
    onSearch: (searchTerm: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({onSearch}) => {
    const [searchText, setSearchText] = useState("");
    const navigate = useNavigate();
     navigate("/details");
    const HandleSearch = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            onSearch(searchText);
            setSearchText("");
        }
    };

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(event.target.value);
    };

    return (
        <div className="relative mb-4">
            <input
            type="text"
            placeholder = "Buscar pokemón..."
            className = "w-full rounded full border border-gray-300"
            value= {searchText}
            onChange= {handleInputChange}
            onKeyDown={HandleSearch}
            />
        </div>
    );
};

export default SearchBar